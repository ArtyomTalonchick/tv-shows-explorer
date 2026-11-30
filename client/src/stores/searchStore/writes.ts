import type { ShowsPage } from "@tv-shows-explorer/shared";
import type { SearchAnswer } from "~/types/SearchAnswer";
import { NO_SEARCH, searchStore } from "./searchStore";

export const setValueInStore = (value: string): void => {
    searchStore.setState({ value });
};

// Forgets the search; the field keeps what it holds.
export const forgetSearchInStore = (): void => {
    searchStore.setState(NO_SEARCH);
};

export const dropAnswerInStore = (): void => {
    searchStore.setState({ answer: null });
};

// A new query starts with every genre, from page 1.
export const askQueryInStore = (query: string): void => {
    searchStore.setState({ query, genre: null, page: 1 });
};

// Another genre starts from page 1; `null` is every genre.
export const askGenreInStore = (genre: string | null): void => {
    searchStore.setState({ genre, page: 1 });
};

export const askPageInStore = (page: number): void => {
    searchStore.setState({ page });
};

// A request is on its way, with the answer kept on screen while it loads (`null` for none).
export const startRequestInStore = (request: AbortController, answer: SearchAnswer | null): void => {
    searchStore.setState({ request, isLoading: true, isLate: false, answer });
};

// The answer is late. Found shows of another query go, so the results show the loading state; those of the query,
// waiting for another genre or page, stay under card skeletons, to come back if it fails.
export const markLateInStore = (): void => {
    searchStore.setState((state) => (state.answer?.query === state.query ? { isLate: true } : { answer: null }));
};

// The request has answered: its answer is on screen.
export const finishRequestInStore = (answer: SearchAnswer): void => {
    searchStore.setState({ request: null, isLoading: false, isLate: false, answer });
};

// The request has failed, and the shown page stays on screen: its genre and its page are asked again.
export const keepShownInStore = (shown: ShowsPage): void => {
    searchStore.setState({ request: null, isLoading: false, isLate: false, genre: shown.genre, page: shown.page });
};
