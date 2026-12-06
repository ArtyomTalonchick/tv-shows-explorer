import type { Show } from "@tv-shows-explorer/shared";
import { requestTvmaze } from "../core/requestTvmaze";
import { searchResultsSchema } from "./searchResultsSchema";
import { toShow } from "./toShow";

// Searches TVmaze, which returns all its results (at most 10) at once. Rejects as `requestTvmaze` does, an answer that
// is not search results included.
export const searchShows = async (query: string, signal: AbortSignal): Promise<Show[]> => {
    const results = await requestTvmaze(`/search/shows?q=${encodeURIComponent(query)}`, searchResultsSchema, signal);
    return results.map(({ show }) => toShow(show));
};
