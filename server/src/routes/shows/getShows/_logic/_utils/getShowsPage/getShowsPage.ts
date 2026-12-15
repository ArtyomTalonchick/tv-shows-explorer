import type { Show, ShowsPage, ShowsQuery } from "@tv-shows-explorer/shared";
import { collectGenres } from "./collectGenres";
import { filterByGenre } from "./filterByGenre";

// The asked page of the found shows of a genre, `perPage` shows long, with the genres of all of them. A page past the
// last one gives the last; no shows of the genre give an empty page 1.
export const getShowsPage = (
    found: Show[],
    { genre, page, perPage }: Pick<ShowsQuery, "genre" | "page" | "perPage">,
): ShowsPage => {
    const filtered = filterByGenre(found, genre);
    const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
    const current = Math.min(page, pageCount);
    const start = (current - 1) * perPage;

    return {
        shows: filtered.slice(start, start + perPage),
        genres: collectGenres(found),
        found: found.length,
        genre,
        total: filtered.length,
        page: current,
        perPage,
    };
};
