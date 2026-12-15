import type { ShowsPage } from "@tv-shows-explorer/shared";
import type { GenreFilterChipProps } from "../../GenreFilterChip/GenreFilterChip";

// A chip of the filter: its key in the list and its props.
export type ChipItem = { key: string; props: GenreFilterChipProps };

// «All» with the number of all the found shows, then the genres of the page; «All» alone with no page shown.
export const listGenreChips = (page: ShowsPage | null): ChipItem[] => {
    const all: ChipItem = { key: "", props: { genre: null, count: page?.found ?? 0 } };
    const genres = (page?.genres ?? []).map(({ genre, count }): ChipItem => ({ key: genre, props: { genre, count } }));
    return [all, ...genres];
};
