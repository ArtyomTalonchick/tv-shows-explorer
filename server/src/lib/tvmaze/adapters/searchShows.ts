import type { Show } from "@tv-shows-explorer/shared";
import { z } from "zod";
import { requestTvmaze } from "../core/requestTvmaze";
import { toShow } from "./toShow";
import { tvmazeShowSchema } from "./tvmazeShowSchema";

// The results of a TVmaze search: https://www.tvmaze.com/api#show-search
const searchResultsSchema = z.array(z.object({ show: tvmazeShowSchema }));

// Searches TVmaze, which returns all its results (at most 10) at once. Rejects as `requestTvmaze` does, an answer that
// is not search results included.
export const searchShows = async (query: string, signal: AbortSignal): Promise<Show[]> => {
    const results = await requestTvmaze(`/search/shows?q=${encodeURIComponent(query)}`, searchResultsSchema, signal);
    return results.map(({ show }) => toShow(show));
};
