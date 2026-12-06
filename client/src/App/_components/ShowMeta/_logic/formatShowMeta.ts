import type { Show } from "@tv-shows-explorer/shared";
import { formatShowYears } from "~/logic/shows/formatShowYears";

// The line under a card's name: «2017–2020 · Drama, Science-Fiction»; a part with no data is left out.
export const formatShowMeta = (show: Pick<Show, "premiered" | "ended" | "genres">): string => {
    return [formatShowYears(show), show.genres.join(", ")].filter(Boolean).join(" · ");
};
