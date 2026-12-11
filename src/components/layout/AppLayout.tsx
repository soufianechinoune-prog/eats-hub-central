import { ReactNode } from "react";
import { AppSidebar } from "./AppSidebar";
import { NotificationBell } from "./NotificationBell";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import csLogo from "@/assets/cs-logo.jpeg";
import { AIAdvisorWidget } from "@/components/ai/AIAdvisorWidget";
import { useAnalyticsContext } from "@/contexts/AnalyticsContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useUserRole } from "@/hooks/useUserRole";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { useActiveChainPOSConnection } from "@/hooks/usePOSConnectors";


interface AppLayoutProps {
  children: ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
  const { selectedChainId } = useAnalyticsContext();
  const { data: role } = useUserRole();
  const isReportsManager = role === "reports_manager";
  const { data: posConnection } = useActiveChainPOSConnection();


  // Fetch active chain name
  const { data: chainData } = useQuery({
    queryKey: ["chain-name-header", selectedChainId],
    queryFn: async () => {
      if (!selectedChainId) return null;
      const { data } = await supabase
        .from("chains")
        .select("name, logo_url")
        .eq("id", selectedChainId)
        .single();
      return data || null;
    },
    enabled: !!selectedChainId,
  });

  const displayName = chainData?.name || "Mijotek";
  const chainLogoUrl = chainData?.logo_url;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        {!isReportsManager && <AppSidebar />}
        <main className="flex-1 min-w-0 bg-background">
          <header className="sticky top-0 z-10 flex h-16 items-center border-b bg-card px-6 shadow-sm">
            {!isReportsManager && <SidebarTrigger className="mr-4" />}
            {isReportsManager ? (
              <div className="flex flex-1 items-center gap-3">
                {chainLogoUrl ? (
                  <img src={chainLogoUrl} alt={displayName} className="h-9 w-9 rounded-md object-cover" />
                ) : !selectedChainId ? (
                  <img src={csLogo} alt="Mijotek" className="h-10 w-10 rounded-full object-cover" />
                ) : null}
                <h1 className="text-xl font-semibold text-foreground">{displayName}</h1>
              </div>
            ) : (
              <div className="flex-1" />
            )}
            {isReportsManager ? (
              <Button variant="ghost" size="sm" onClick={async () => { await supabase.auth.signOut(); window.location.href = "/login"; }}>
                <LogOut className="h-4 w-4 mr-2" /> Déconnexion
              </Button>
            ) : (
              <NotificationBell />
            )}
          </header>
          <div className="p-6">
            {posConnection?.connector_id === "splash360" && posConnection.last_sync_error != null && (
              <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                <p>
                  La caisse Splash ne se synchronise plus depuis {posConnection.last_sync_error_at
                    ? formatDistanceToNow(new Date(posConnection.last_sync_error_at), { locale: fr })
                    : "une durée inconnue"} : le CA caisse n'est plus à jour.
                </p>
                <Button asChild variant="outline" size="sm" className="border-destructive/30 text-destructive">
                  <Link to="/settings/integrations">Reconnecter</Link>
                </Button>
              </div>
            )}
            {children}
          </div>
        </main>
        {!isReportsManager && <AIAdvisorWidget />}
      </div>
    </SidebarProvider>
  );
};

