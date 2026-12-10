export interface MyliAbsaInput {
  absaCategories?: unknown;
  absaSentiments?: unknown;
  absaTopics?: unknown;
}

export function extractAbsa(review: MyliAbsaInput) {
  const categories = Array.isArray(review.absaCategories) ? review.absaCategories : [];
  const sentiments = Array.isArray(review.absaSentiments) ? review.absaSentiments : [];
  const topics = Array.isArray(review.absaTopics) ? review.absaTopics : [];
  const absa = categories.map((item, i) => ({
    categories: Array.isArray(item) ? item.filter((v): v is string => typeof v === "string") : [],
    sentiment: typeof sentiments[i] === "string" ? sentiments[i] : "",
    topic: typeof topics[i] === "string" ? topics[i] : "",
  }));
  return { absa, themes: [...new Set(absa.flatMap((item) => item.categories))], absa_fetched: true };
}

export function reviewUrl(base: string, params: Record<string, string>, themesOnly = false) {
  // Myli cursors carry the original filters/ABSA flag and reject any repeated option.
  if (params.cursor) return `${base}/reviews?${new URLSearchParams({ cursor: params.cursor, limit: params.limit ?? "200" })}`;
  const query = new URLSearchParams({ ...params, withAbsaAnalysis: "true" });
  if (themesOnly) query.set("commentType", "with_comment");
  return `${base}/reviews?${query}`;
}