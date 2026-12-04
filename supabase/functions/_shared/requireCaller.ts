import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

/**
 * Contrôle d'accès des fonctions serveur (le « portier »).
 *
 * Pourquoi : la passerelle ne vérifie au mieux qu'une clé publique, visible dans le code du site, et
 * n'importe qui peut se créer un compte. Chaque fonction doit donc vérifier elle-même QUI l'appelle
 * et SUR QUOI il a le droit d'agir, avant d'utiliser la clé de service.
 *
 * Trois niveaux, du plus large au plus strict :
 *  - requireCaller(req)            : une autre fonction serveur (clé de service) ou un MEMBRE de Mijotek,
 *                                    c'est-à-dire un compte rattaché à au moins une enseigne. Un compte
 *                                    créé par un inconnu, sans enseigne, est refusé.
 *  - requireAccess(req, { ... })   : en plus, le membre doit avoir le droit sur l'enseigne ou le restaurant visé.
 *  - requireSuperAdmin(req)        : clé de service ou super administrateur uniquement.
 *
 * Les droits sont lus dans `user_chain_access` (une ligne par enseigne ; enseigne vide + rôle
 * `super_admin` = toutes les enseignes), comme `user_has_chain_access` et `is_super_admin` côté base.
 */
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

export type Caller =
  | { kind: "service" }
  | { kind: "user"; userId: string; superAdmin: boolean; chainIds: string[] };

function refuse(status: 401 | 403 = 401): Response {
  return new Response(JSON.stringify({ error: status === 401 ? "Non autorisé" : "Accès refusé" }), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

/** Comparaison à durée constante, pour ne rien laisser deviner de la clé de service. */
function sameSecret(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i % (y.length || 1)];
  return diff === 0;
}

function admin() {
  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  return url && serviceKey ? { client: createClient(url, serviceKey), serviceKey } : null;
}

/**
 * Qui appelle ? Renvoie `null` pour tout appel sans identité reconnue : pas de jeton, clé publique seule,
 * session invalide, ou compte sans aucune enseigne.
 */
export async function identifyCaller(req: Request): Promise<Caller | null> {
  const header = req.headers.get("Authorization") ?? "";
  const token = header.replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;

  const a = admin();
  if (!a) return null;
  if (sameSecret(token, a.serviceKey)) return { kind: "service" };

  try {
    const { data, error } = await a.client.auth.getUser(token);
    if (error || !data?.user) return null;
    const { data: rows, error: accessError } = await a.client
      .from("user_chain_access")
      .select("chain_id, role")
      .eq("user_id", data.user.id);
    if (accessError || !rows || rows.length === 0) return null;
    return {
      kind: "user",
      userId: data.user.id,
      superAdmin: rows.some((r) => r.chain_id === null && r.role === "super_admin"),
      chainIds: rows.map((r) => r.chain_id).filter((c): c is string => typeof c === "string"),
    };
  } catch {
    return null;
  }
}

/** Le membre a-t-il le droit sur cette enseigne ? (La clé de service et le super administrateur : toujours.) */
export function canAccessChain(caller: Caller, chainId: string | null | undefined): boolean {
  if (caller.kind === "service" || caller.superAdmin) return true;
  return !!chainId && caller.chainIds.includes(chainId);
}

/**
 * Clé de service ou membre de Mijotek. Renvoie `null` si l'appel est autorisé, sinon la réponse à
 * retourner telle quelle.
 */
export async function requireCaller(req: Request): Promise<Response | null> {
  return (await identifyCaller(req)) ? null : refuse(401);
}

/** Clé de service ou super administrateur uniquement. */
export async function requireSuperAdmin(req: Request): Promise<Response | null> {
  const caller = await identifyCaller(req);
  if (!caller) return refuse(401);
  return caller.kind === "service" || caller.superAdmin ? null : refuse(403);
}

/**
 * Clé de service, ou membre ayant le droit sur la cible. Donner l'enseigne (`chainId`) ou le restaurant
 * (`restaurantId`, dont on lit l'enseigne). Une cible absente ou inconnue est refusée pour un membre.
 * Renvoie `{ caller }` si l'appel est autorisé, sinon `{ refused }` : la réponse à retourner telle quelle.
 */
export async function requireAccess(
  req: Request,
  target: { chainId?: string | null; restaurantId?: string | null },
): Promise<{ caller: Caller; refused?: undefined } | { refused: Response; caller?: undefined }> {
  const caller = await identifyCaller(req);
  if (!caller) return { refused: refuse(401) };
  if (caller.kind === "service" || caller.superAdmin) return { caller };

  let chainId = target.chainId ?? null;
  if (!chainId && target.restaurantId) {
    const a = admin();
    if (!a) return { refused: refuse(403) };
    const { data } = await a.client.from("restaurants").select("chain_id").eq("id", target.restaurantId).maybeSingle();
    chainId = data?.chain_id ?? null;
  }
  return canAccessChain(caller, chainId) ? { caller } : { refused: refuse(403) };
}
