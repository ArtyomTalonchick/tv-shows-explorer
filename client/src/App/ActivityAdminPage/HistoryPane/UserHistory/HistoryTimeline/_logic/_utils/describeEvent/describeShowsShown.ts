import type { ActivityPayload } from "@tv-shows-explorer/shared";
import type { EventDescription } from "../../../types";
import { formatFields } from "./formatFields";

// The results of a search shown: the query, and the genre, the page and the number found.
export const describeShowsShown = ({ query, genre, page, found }: ActivityPayload<"showsShown">): EventDescription => {
    return { text: `Shows shown for “${query}”`, term: null, detail: formatFields({ genre, page, found }) };
};
