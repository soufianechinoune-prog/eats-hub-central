import { describe, it, expect, beforeEach, vi } from "vitest";

/**
 * Le « portier » des fonctions serveur : qui a le droit d'appeler, et sur quelle enseigne.
 * On simule la base : 4 jetons (inconnu sans enseigne, membre Chicken Street, super administrateur,
 * clé publique du site) et 2 restaurants (un par enseigne).
 */
const SERVICE_KEY = "cle-de-service";
const CS = "chain-cs";
const TC = "chain-tc";

const USERS: Record<string, string> = { "jeton-inconnu": "u-inconnu", "jeton-cs": "u-cs", "jeton-admin": "u-admin" };
const ACCESS: Record<string, Array<{ chain_id: string | null; role: string }>> = {
  "u-inconnu": [],
  "u-cs": [{ chain_id: CS, role: "client" }],
  "u-admin": [{ chain_id: null, role: "super_admin" }],
};
const RESTAURANTS: Record<string, string> = { "resto-cs": CS, "resto-tc": TC };

vi.mock("https://esm.sh/@supabase/supabase-js@2", () => ({
  createClient: () => ({
    auth: {
      getUser: async (token: string) =>
        USERS[token] ? { data: { user: { id: USERS[token] } }, error: null } : { data: { user: null }, error: new Error("invalid") },
    },
    from: (table: string) => ({
      select: () => ({
        eq: (_col: string, value: string) => {
          if (table === "user_chain_access") return Promise.resolve({ data: ACCESS[value] ?? [], error: null });
          return {
            maybeSingle: async () => ({ data: RESTAURANTS[value] ? { chain_id: RESTAURANTS[value] } : null, error: null }),
          };
        },
      }),
    }),
  }),
}));

const env: Record<string, string> = {};
vi.stubGlobal("Deno", { env: { get: (k: string) => env[k] } });

// Le fichier testé est du code serveur (Deno) : on le charge à l'exécution pour que la vérification
// des types du site ne le suive pas.
type Refusal = Response | null;
type Access = { refused?: Response };
type Target = { chainId?: string | null; restaurantId?: string | null };
const GUARD_PATH = "../../supabase/functions/_shared/requireCaller";
const guard = (await import(/* @vite-ignore */ GUARD_PATH)) as {
  requireCaller: (req: Request) => Promise<Refusal>;
  requireSuperAdmin: (req: Request) => Promise<Refusal>;
  requireAccess: (req: Request, target: Target) => Promise<Access>;
};
const { requireAccess, requireCaller, requireSuperAdmin } = guard;

const call = (token?: string) =>
  new Request("https://x.test/fn", { method: "POST", headers: token ? { Authorization: `Bearer ${token}` } : {} });

beforeEach(() => {
  env.SUPABASE_URL = "https://x.test";
  env.SUPABASE_SERVICE_ROLE_KEY = SERVICE_KEY;
});

describe("requireCaller — clé de service ou membre", () => {
  it("refuse un appel sans jeton", async () => {
    expect((await requireCaller(call()))?.status).toBe(401);
  });
  it("refuse la clé publique du site (ce n'est pas une session)", async () => {
    expect((await requireCaller(call("cle-publique")))?.status).toBe(401);
  });
  it("refuse un compte créé par un inconnu, rattaché à aucune enseigne", async () => {
    expect((await requireCaller(call("jeton-inconnu")))?.status).toBe(401);
  });
  it("laisse passer un membre, un super administrateur et la clé de service", async () => {
    expect(await requireCaller(call("jeton-cs"))).toBeNull();
    expect(await requireCaller(call("jeton-admin"))).toBeNull();
    expect(await requireCaller(call(SERVICE_KEY))).toBeNull();
  });
  it("refuse tout le monde si la fonction n'a pas sa clé de service", async () => {
    delete env.SUPABASE_SERVICE_ROLE_KEY;
    expect((await requireCaller(call("jeton-admin")))?.status).toBe(401);
    expect((await requireCaller(call(SERVICE_KEY)))?.status).toBe(401);
  });
});

describe("requireAccess — le droit sur l'enseigne visée", () => {
  it("un membre agit sur son enseigne et sur ses restaurants", async () => {
    expect((await requireAccess(call("jeton-cs"), { chainId: CS })).refused).toBeUndefined();
    expect((await requireAccess(call("jeton-cs"), { restaurantId: "resto-cs" })).refused).toBeUndefined();
  });
  it("un membre ne peut rien sur l'autre enseigne", async () => {
    expect((await requireAccess(call("jeton-cs"), { chainId: TC })).refused?.status).toBe(403);
    expect((await requireAccess(call("jeton-cs"), { restaurantId: "resto-tc" })).refused?.status).toBe(403);
  });
  it("une cible absente ou inconnue est refusée pour un membre", async () => {
    expect((await requireAccess(call("jeton-cs"), {})).refused?.status).toBe(403);
    expect((await requireAccess(call("jeton-cs"), { restaurantId: "resto-inconnu" })).refused?.status).toBe(403);
  });
  it("le super administrateur et la clé de service passent partout", async () => {
    expect((await requireAccess(call("jeton-admin"), { restaurantId: "resto-tc" })).refused).toBeUndefined();
    expect((await requireAccess(call(SERVICE_KEY), { chainId: TC })).refused).toBeUndefined();
  });
  it("un inconnu est refusé avant même de regarder la cible", async () => {
    expect((await requireAccess(call("jeton-inconnu"), { chainId: CS })).refused?.status).toBe(401);
    expect((await requireAccess(call(), { chainId: CS })).refused?.status).toBe(401);
  });
});

describe("requireSuperAdmin — envois d'e-mails et de rapports", () => {
  it("refuse un simple membre", async () => {
    expect((await requireSuperAdmin(call("jeton-cs")))?.status).toBe(403);
  });
  it("refuse un inconnu", async () => {
    expect((await requireSuperAdmin(call("jeton-inconnu")))?.status).toBe(401);
  });
  it("laisse passer le super administrateur et la clé de service", async () => {
    expect(await requireSuperAdmin(call("jeton-admin"))).toBeNull();
    expect(await requireSuperAdmin(call(SERVICE_KEY))).toBeNull();
  });
});
