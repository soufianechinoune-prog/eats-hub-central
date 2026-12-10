import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { ReputationSummary, RestaurantReputation, ReviewPlatform } from "@/lib/myliReputation";

const validChain = (chain: string | null) => !!chain && chain !== "00000000-0000-0000-0000-000000000000";
export function useMyliReputation(chain: string | null, ids: string[], start: string, end: string, platform: ReviewPlatform, ready: boolean) {
  const summary = useQuery({
    queryKey: ["myli-reputation", chain, ids, start, end, platform],
    enabled: validChain(chain) && ready && ids.length > 0,
    staleTime: 60_000, retry: false,
    queryFn: async () => {
      if (!chain) throw new Error("Enseigne requise");
      const { data, error } = await supabase.rpc("get_myli_reputation", { p_chain_id: chain, p_restaurant_ids: ids, p_start: start, p_end: end, p_platform: platform, p_include_revenue: false });
      if (error) throw error;
      return data as unknown as ReputationSummary;
    },
  });
  const revenue = useQuery({
    queryKey: ["myli-reputation-revenue", chain, ids, start, end], enabled: summary.isSuccess && ids.length > 0,
    staleTime: 60_000, retry: false,
    queryFn: async () => {
      if (!chain) throw new Error("Enseigne requise");
      const results: Partial<import("@/lib/myliReputation").ReputationRow>[] = [];
      const batches = Array.from({ length: Math.ceil(ids.length / 8) }, (_, i) => ids.slice(i * 8, i * 8 + 8));
      for (let i = 0; i < batches.length; i += 2) {
        const pair = await Promise.all(batches.slice(i, i + 2).map(async (batch) => {
          const { data, error } = await supabase.rpc("get_myli_reputation_revenue", { p_chain_id: chain, p_restaurant_ids: batch, p_start: start, p_end: end });
          if (error) throw error;
          return data as unknown as Partial<import("@/lib/myliReputation").ReputationRow>[];
        }));
        results.push(...pair.flat());
      }
      return results;
    },
  });
  const amounts = new Map(revenue.data?.map((row) => [row.restaurant_id, row]));
  return { ...summary, data: summary.data ? { ...summary.data, rows: summary.data.rows.map((row) => ({ ...row, ...amounts.get(row.restaurant_id) })) } : undefined, revenueLoading: revenue.isFetching, revenueError: revenue.error };
}
export function useMyliRestaurant(chain: string | null, id: string, start: string, end: string, platform: ReviewPlatform, weeks: number) {
  return useQuery({
    queryKey: ["myli-restaurant-reputation", chain, id, start, end, platform, weeks],
    enabled: validChain(chain) && !!id,
    staleTime: 60_000, retry: false,
    queryFn: async () => {
      if (!chain) throw new Error("Enseigne requise");
      const [detail, coverage] = await Promise.all([
        supabase.rpc("get_myli_restaurant_reputation", { p_chain_id: chain, p_restaurant_id: id, p_start: start, p_end: end, p_platform: platform, p_weeks: weeks }),
        supabase.rpc("get_myli_reputation_coverage", { p_chain_id: chain, p_restaurant_ids: [id], p_start: start, p_end: end, p_platform: platform }),
      ]);
      if (detail.error) throw detail.error;
      if (coverage.error) throw coverage.error;
      const result = detail.data as unknown as RestaurantReputation;
      const counts = coverage.data as unknown as { text_count: number; fetched_count: number };
      return { ...result, summary: { ...result.summary, ...counts } };
    },
  });
}