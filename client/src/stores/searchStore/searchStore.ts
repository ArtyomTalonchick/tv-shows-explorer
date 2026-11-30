import { createStore } from "zustand/vanilla";
import type { SearchAnswer } from "~/types/SearchAnswer";

export type SearchState = {
    value: string;
    query: string;
    genre: string | null;
    page: number;
    request: AbortController | null;
    isLoading: boolean;
    isLate: boolean;
    answer: SearchAnswer | null;
};

// No search: what the store holds on start and after a search is forgotten, the field aside.
export const NO_SEARCH = {
    query: "",
    genre: null,
    page: 1,
    request: null,
    isLoading: false,
    isLate: false,
    answer: null,
} satisfies Omit<SearchState, "value">;

export const searchStore = createStore<SearchState>()(() => ({
    value: "",
    ...NO_SEARCH,
}));
