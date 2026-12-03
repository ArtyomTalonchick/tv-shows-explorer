import { showsPageSchema, type ShowsPage, type ShowsQuery } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

// `GET /api/shows`: a page of the found shows of a genre, `perPage` shows long, the genre left out when there is none.
// Rejects as `requestApi` does.
export const getShows = async ({
    query,
    genre,
    page,
    perPage,
    signal,
}: ShowsQuery & ApiOptions): Promise<ShowsPage> => {
    const search = new URLSearchParams({ q: query, page: String(page), perPage: String(perPage) });
    if (genre !== null) {
        search.set("genre", genre);
    }

    return await requestApi(`/shows?${search}`, showsPageSchema, { signal });
};
