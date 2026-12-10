import React, { Suspense, useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AIAdvisorProvider } from "@/contexts/AIAdvisorContext";
import { AnalyticsProvider } from "./contexts/AnalyticsContext";
import { useUserRole } from "./hooks/useUserRole";
import { useToast } from "./hooks/use-toast";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { isRecoverableModuleError, reloadOnceForChunkError } from "@/lib/chunkRecovery";
import { Button } from "@/components/ui/button";

// Static imports (critical for startup)
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Login from "./pages/Login";
import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound";
import ResetPassword from "./pages/ResetPassword";
import UberCallback from "./pages/UberCallback";
import OAuthConsent from "./pages/OAuthConsent";
import { AppLayout } from "./components/layout/AppLayout";

// Lazy-loaded pages
const Overview = React.lazy(() => import("./pages/Overview"));
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const Restaurants = React.lazy(() => import("./pages/Restaurants"));
const RestaurantMenu = React.lazy(() => import("./pages/RestaurantMenu"));
const UberConnections = React.lazy(() => import("./pages/UberConnections"));
const Exports = React.lazy(() => import("./pages/Exports"));
const Reports = React.lazy(() => import("./pages/Reports"));
const WeeklyReportDownload = React.lazy(() => import("./pages/WeeklyReportDownload"));
const Disputes = React.lazy(() => import("./pages/Disputes"));
const UberNaming = React.lazy(() => import("./pages/UberNaming"));
const UberLinkStores = React.lazy(() => import("./pages/UberLinkStores"));
const UberStoreBulkMapping = React.lazy(() => import("./pages/UberStoreBulkMapping"));
const MenuEditor = React.lazy(() => import("./pages/MenuEditor"));
const Analytics = React.lazy(() => import("./pages/Analytics"));
const RankingDetail = React.lazy(() => import("./pages/RankingDetail"));
const RestaurantDetail = React.lazy(() => import("./pages/RestaurantDetail"));
const RestaurantPerformance = React.lazy(() => import("./pages/RestaurantPerformance"));
const Reputation = React.lazy(() => import("./pages/Reputation"));
const Messaging = React.lazy(() => import("./pages/Messaging"));
const ReportImport = React.lazy(() => import("./pages/ReportImport"));
const ImportGuide = React.lazy(() => import("./pages/ImportGuide"));
const DowntimeComparison = React.lazy(() => import("./pages/DowntimeComparison"));
const RatingsComparison = React.lazy(() => import("./pages/RatingsComparison"));
const OpeningHoursComparison = React.lazy(() => import("./pages/OpeningHoursComparison"));
const PrepTimeComparison = React.lazy(() => import("./pages/PrepTimeComparison"));
const AdsSpendAnalysis = React.lazy(() => import("./pages/AdsSpendAnalysis"));
const AdsReturn = React.lazy(() => import("./pages/AdsReturn"));
const AdsSpendRestaurant = React.lazy(() => import("./pages/AdsSpendRestaurant"));
const TotalDeliveryTimeComparison = React.lazy(() => import("./pages/TotalDeliveryTimeComparison"));
const InaccurateOrdersComparison = React.lazy(() => import("./pages/InaccurateOrdersComparison"));
const UberStoreMapping = React.lazy(() => import("./pages/UberStoreMapping"));
const DeliverooMatching = React.lazy(() => import("./pages/DeliverooMatching"));
const ItemSales = React.lazy(() => import("./pages/ItemSales"));
const OnsiteSales = React.lazy(() => import("./pages/OnsiteSales"));
const CaissePayments = React.lazy(() => import("./pages/CaissePayments"));
const CaisseAvgBasket = React.lazy(() => import("./pages/CaisseAvgBasket"));
const CaisseOrderVolume = React.lazy(() => import("./pages/CaisseOrderVolume"));
const ProductMix = React.lazy(() => import("./pages/ProductMix"));
const CaisseStockouts = React.lazy(() => import("./pages/CaisseStockouts"));
const CaisseProductSales = React.lazy(() => import("./pages/CaisseProductSales"));
const Chataigne = React.lazy(() => import("./pages/Chataigne"));
const ChataigneTarification = React.lazy(() => import("./pages/ChataigneTarification"));
const ChataigneGrowth = React.lazy(() => import("./pages/ChataigneGrowth"));
const ChataigneReferral = React.lazy(() => import("./pages/ChataigneReferral"));
const ChataigneClients = React.lazy(() => import("./pages/ChataigneClients"));
const ChataigneCrossStore = React.lazy(() => import("./pages/ChataigneCrossStore"));
const ChataigneDeliveryGain = React.lazy(() => import("./pages/ChataigneDeliveryGain"));
const DeliverooProfitability = React.lazy(() => import("./pages/DeliverooProfitability"));
const InstorePrices = React.lazy(() => import("./pages/InstorePrices"));
const SuccessScore = React.lazy(() => import("./pages/SuccessScore"));
const Reviews = React.lazy(() => import("./pages/Reviews"));
const Admin = React.lazy(() => import("./pages/Admin"));
const AdminAIUsage = React.lazy(() => import("./pages/AdminAIUsage"));
const Account = React.lazy(() => import("./pages/Account"));
const Integrations = React.lazy(() => import("./pages/Integrations"));
const UberBackfill = React.lazy(() => import("./pages/UberBackfill"));
const UberBackfillHistorique = React.lazy(() => import("./pages/UberBackfillHistorique"));
const UberBackfillCA = React.lazy(() => import("./pages/UberBackfillCA"));
const AdminChataigneProductMapping = React.lazy(() => import("./pages/AdminChataigneProductMapping"));
const Live = React.lazy(() => import("./pages/Live"));

class ChunkLoadBoundary extends React.Component<{ children: React.ReactNode }, { error: unknown }> {
  state = { error: null };

  static getDerivedStateFromError(error: unknown) {
    return { error };
  }

  componentDidCatch(error: unknown) {
    if (isRecoverableModuleError(error)) reloadOnceForChunkError();
  }

  render() {
    if (this.state.error) {
      if (!isRecoverableModuleError(this.state.error)) throw this.state.error;

      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center text-foreground">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <div className="space-y-1">
            <p className="text-sm font-medium">Mise à jour de l'application en cours…</p>
            <p className="text-xs text-muted-foreground">La page va se recharger automatiquement.</p>
          </div>
          <Button variant="link" onClick={() => window.location.reload()}>
            Recharger maintenant
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: 2,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
});

const P = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute>
    <ReportsManagerGate>{children}</ReportsManagerGate>
  </ProtectedRoute>
);

// If the logged-in user is a "reports_manager", lock them to the overview
const ReportsManagerGate = ({ children }: { children: React.ReactNode }) => {
  const { data: role, isLoading } = useUserRole();
  const path = typeof window !== "undefined" ? window.location.pathname : "";
  if (isLoading) return null;
  if (role === "reports_manager" && path !== "/overview" && !path.startsWith("/r/wr/") && path !== "/account") {
    return <Navigate to="/overview" replace />;
  }
  return <>{children}</>;
};

const ImportRoute = ({ children }: { children: React.ReactNode }) => {
  const { data: role, isLoading } = useUserRole();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && role !== "super_admin" && role !== "importer") {
      toast({ title: "Accès restreint", description: "Vous n'avez pas accès à cette section.", variant: "destructive" });
    }
  }, [isLoading, role]);

  if (isLoading) return null;
  if (role !== "super_admin" && role !== "importer") return <Navigate to="/overview" replace />;
  return <>{children}</>;
};


const SmartHome = () => {
  const [session, setSession] = useState<null | "loading" | "authed" | "anon">("loading");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session ? "authed" : "anon");
    });
  }, []);

  if (session === "loading") {
    return <div className="flex items-center justify-center h-screen"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }
  if (session === "authed") return <Navigate to="/overview" replace />;
  return <Landing />;
};

const App = () => {
  return (
    <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <TooltipProvider>
          <AIAdvisorProvider>
            <AnalyticsProvider>
              <Toaster />
              <Sonner />
                <ChunkLoadBoundary>
                  <Suspense fallback={<div className="flex items-center justify-center h-screen"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
                    <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<SmartHome />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/auth" element={<Navigate to="/login" replace />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/auth/uber/callback" element={<UberCallback />} />
                    <Route path="/uber-callback" element={<UberCallback />} />
                    <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
                    <Route path="/r/wr/:token" element={<P><WeeklyReportDownload /></P>} />


                    {/* Protected routes */}
                    <Route path="/live" element={<P><AppLayout><Live /></AppLayout></P>} />
                    <Route path="/overview" element={<P><AppLayout><Overview /></AppLayout></P>} />
                    <Route path="/classements" element={<P><AppLayout><Dashboard /></AppLayout></P>} />
                    <Route path="/restaurants" element={<P><AppLayout><Restaurants /></AppLayout></P>} />
                    <Route path="/messaging" element={<P><AppLayout><Messaging /></AppLayout></P>} />
                    <Route path="/restaurants/:id" element={<P><AppLayout><RestaurantDetail /></AppLayout></P>} />
                    <Route path="/restaurants/:id/performance" element={<P><AppLayout><RestaurantPerformance /></AppLayout></P>} />
                    <Route path="/restaurants/:restaurantId/menu" element={<P><RestaurantMenu /></P>} />
                    <Route path="/uber-connections" element={<P><AppLayout><UberConnections /></AppLayout></P>} />
                    <Route path="/uber-naming" element={<P><AppLayout><UberNaming /></AppLayout></P>} />
                    <Route path="/uber-link-stores" element={<P><AppLayout><UberLinkStores /></AppLayout></P>} />
                    <Route path="/uber-store-bulk" element={<P><AppLayout><UberStoreBulkMapping /></AppLayout></P>} />
                    <Route path="/exports" element={<P><AppLayout><Exports /></AppLayout></P>} />
                    <Route path="/reports" element={<P><Reports /></P>} />
                    <Route path="/menu-editor" element={<P><MenuEditor /></P>} />
                    <Route path="/disputes" element={<P><AppLayout><Disputes /></AppLayout></P>} />
                    <Route path="/analytics" element={<Navigate to="/analytics/overview" replace />} />
                    <Route path="/analytics/reputation" element={<P><AppLayout><Reputation /></AppLayout></P>} />
                    <Route path="/analytics/:viewMode" element={<P><AppLayout><Analytics /></AppLayout></P>} />
                    <Route path="/analytics/ranking/:metric" element={<P><RankingDetail /></P>} />
                    <Route path="/report-import" element={<P><ImportRoute><AppLayout><ReportImport /></AppLayout></ImportRoute></P>} />
                    <Route path="/import-guide" element={<P><ImportRoute><AppLayout><ImportGuide /></AppLayout></ImportRoute></P>} />
                    <Route path="/compare/downtime" element={<P><AppLayout><DowntimeComparison /></AppLayout></P>} />
                    <Route path="/compare/ratings" element={<P><AppLayout><RatingsComparison /></AppLayout></P>} />
                    <Route path="/compare/opening-hours" element={<P><AppLayout><OpeningHoursComparison /></AppLayout></P>} />
                    <Route path="/compare/prep-time" element={<P><AppLayout><PrepTimeComparison /></AppLayout></P>} />
                    <Route path="/analytics/ads-spend" element={<P><AppLayout><AdsSpendAnalysis /></AppLayout></P>} />
                    <Route path="/analytics/ads-return" element={<P><AppLayout><AdsReturn /></AppLayout></P>} />
                    <Route path="/analytics/ads-spend/:restaurantId" element={<P><AppLayout><AdsSpendRestaurant /></AppLayout></P>} />
                    <Route path="/compare/total-delivery-time" element={<P><AppLayout><TotalDeliveryTimeComparison /></AppLayout></P>} />
                    <Route path="/compare/inaccurate-orders" element={<P><AppLayout><InaccurateOrdersComparison /></AppLayout></P>} />
                    <Route path="/compare/profitability" element={<Navigate to="/analytics/finances" replace />} />
                    <Route path="/item-sales" element={<P><ItemSales /></P>} />
                    <Route path="/analytics/onsite-sales" element={<P><OnsiteSales /></P>} />
                    <Route path="/caisse/paiements" element={<P><CaissePayments /></P>} />
                    <Route path="/caisse/volume" element={<P><CaisseOrderVolume /></P>} />
                    <Route path="/caisse/panier-moyen" element={<P><CaisseAvgBasket /></P>} />
                    <Route path="/mix-produit" element={<P><ProductMix /></P>} />
                    <Route path="/caisse/ruptures" element={<P><CaisseStockouts /></P>} />
                    <Route path="/caisse/produits" element={<P><CaisseProductSales /></P>} />
                    <Route path="/chataigne" element={<P><Chataigne /></P>} />
                    <Route path="/chataigne/tarification" element={<P><ChataigneTarification /></P>} />
                    <Route path="/chataigne/croissance" element={<P><ChataigneGrowth /></P>} />
                    <Route path="/chataigne/parrainage" element={<P><ChataigneReferral /></P>} />
                    <Route path="/chataigne/clients" element={<P><ChataigneClients /></P>} />
                    <Route path="/chataigne/mobilite" element={<P><ChataigneCrossStore /></P>} />
                    <Route path="/chataigne/rentabilite" element={<P><ChataigneDeliveryGain /></P>} />
                    <Route path="/deliveroo/rentabilite" element={<P><DeliverooProfitability /></P>} />
                    <Route path="/prix-sur-place" element={<P><InstorePrices /></P>} />
                    <Route path="/success-score" element={<P><AppLayout><SuccessScore /></AppLayout></P>} />
                    <Route path="/uber-mapping" element={<P><ImportRoute><AppLayout><UberStoreMapping /></AppLayout></ImportRoute></P>} />
                    <Route path="/deliveroo-matching" element={<P><ImportRoute><AppLayout><DeliverooMatching /></AppLayout></ImportRoute></P>} />
                    <Route path="/admin" element={<P><AppLayout><Admin /></AppLayout></P>} />
                    <Route path="/admin/ai-usage" element={<P><AppLayout><AdminAIUsage /></AppLayout></P>} />
                    <Route path="/account" element={<P><AppLayout><Account /></AppLayout></P>} />
                    <Route path="/reviews" element={<P><AppLayout><Reviews /></AppLayout></P>} />
                    <Route path="/settings/integrations" element={<P><AppLayout><Integrations /></AppLayout></P>} />
                    <Route path="/admin/uber-backfill" element={<P><AppLayout><UberBackfill /></AppLayout></P>} />
                    <Route path="/admin/uber-backfill-historique" element={<P><AppLayout><UberBackfillHistorique /></AppLayout></P>} />
                    <Route path="/admin/uber-backfill-ca" element={<P><AppLayout><UberBackfillCA /></AppLayout></P>} />
                    <Route path="/admin/chataigne-produits" element={<P><AppLayout><AdminChataigneProductMapping /></AppLayout></P>} />
                    <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </ChunkLoadBoundary>
            </AnalyticsProvider>
          </AIAdvisorProvider>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
    </BrowserRouter>
  );
};

export default App;
