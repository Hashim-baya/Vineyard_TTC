/**
 * Search wording. The original off-canvas search box submits to Joomla Smart Search
 * (reference/states/search-results-*.png). Its live index was empty, so it never returned results;
 * the reconstruction searches the published content of this site instead.
 */
export const searchText = {
  /** Off-canvas input placeholder and accessible label (original). */
  placeholder: "Search …",
  label: "Search",
  /** Results page (original Joomla Smart Search wording). */
  formHeading: "Search Form",
  termsLabel: "Search Terms:",
  button: "Search",
  noResultsHeading: "No Results Found",
  noResults: (q: string) => `No search results could be found for query: ${q}.`,
  // --- New wording: the original never displayed a results list ---
  resultsCount: (n: number, q: string) => `${n} ${n === 1 ? "result" : "results"} found for: ${q}.`,
  emptyQuery: "Enter a search term to search this website.",
} as const;
