import type { ShowsPage } from "@tv-shows-explorer/shared";

// The server's answer to a search for `query`: a page of the found shows, or `failed` and no page.
export type SearchAnswer = {
    query: string;
    data: ShowsPage | null;
    failed: boolean;
};
