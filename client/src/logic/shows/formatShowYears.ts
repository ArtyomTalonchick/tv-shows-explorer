import type { Show } from "@tv-shows-explorer/shared";

// The years a show ran: «2017–2020», «2019» when it began and ended in one year, «2022–» while it still runs; `null`
// with no start date.
export const formatShowYears = ({ premiered, ended }: Pick<Show, "premiered" | "ended">): string | null => {
    const from = premiered?.slice(0, 4) ?? null;
    const to = ended?.slice(0, 4) ?? "";

    if (!from) {
        return null;
    }
    if (to === from) {
        return from;
    }
    return `${from}–${to}`;
};
