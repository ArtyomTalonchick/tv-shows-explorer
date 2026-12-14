import type { ShowsPage, ShowsQuery } from "@tv-shows-explorer/shared";
import { getShows } from "~/lib/api";
import { getFeatureFlag, ensureFeatureFlags } from "~/lib/featureFlags";
import { getPerPage } from "~/logic/search/getPerPage";

type RequestShowsParams = Omit<ShowsQuery, "perPage"> & { signal: AbortSignal };

// Asks the server for a page of the found shows, as long as the cards of the showCard flag fill. The page size depends
// on the flag: a search right after the start waits for its value, rather than asking for a page of the default cards.
export const requestShows = async ({ query, genre, page, signal }: RequestShowsParams): Promise<ShowsPage> => {
    await ensureFeatureFlags();
    const perPage = getPerPage(getFeatureFlag("showCard"));
    return await getShows({ query, genre, page, perPage, signal });
};
