import { useStore } from "zustand";
import type { SearchAnswer } from "~/types/SearchAnswer";
import { searchStore, type SearchState } from "./searchStore";

// What the search field holds, as typed: the hero's field and the results screen's field are one field.
const value = (state: SearchState): string => state.value;
export const getSearchValue = (): string => value(searchStore.getState());
export const useSearchValue = (): string => useStore(searchStore, value);

// What the results ask the server for: the trimmed query once typing has stopped ("" for none), and the genre and the
// page chosen for it.
const query = (state: SearchState): string => state.query;
export const getAskedQuery = (): string => query(searchStore.getState());
export const useAskedQuery = (): string => useStore(searchStore, query);

const genre = (state: SearchState): string | null => state.genre;
export const getAskedGenre = (): string | null => genre(searchStore.getState());
export const useAskedGenre = (): string | null => useStore(searchStore, genre);

const page = (state: SearchState): number => state.page;
export const getAskedPage = (): number => page(searchStore.getState());
export const useAskedPage = (): number => useStore(searchStore, page);

// The request on its way, `null` once it has answered. A newer request replaces it, and its answer is dropped.
const request = (state: SearchState): AbortController | null => state.request;
export const getRequest = (): AbortController | null => request(searchStore.getState());
export const useRequest = (): AbortController | null => useStore(searchStore, request);

// A request is on its way.
const isLoading = (state: SearchState): boolean => state.isLoading;
export const getIsLoading = (): boolean => isLoading(searchStore.getState());
export const useIsLoading = (): boolean => useStore(searchStore, isLoading);

// The answer of another genre or page is late: the shown cards turn into card skeletons until it comes.
const isLate = (state: SearchState): boolean => state.isLate;
export const getIsLate = (): boolean => isLate(searchStore.getState());
export const useIsLate = (): boolean => useStore(searchStore, isLate);

// The answer on screen. Found shows stay here while the next query waits and loads, until its answer is late; an
// empty or failed answer goes as soon as the field changes or the next request starts.
const answer = (state: SearchState): SearchAnswer | null => state.answer;
export const getAnswer = (): SearchAnswer | null => answer(searchStore.getState());
export const useAnswer = (): SearchAnswer | null => useStore(searchStore, answer);

// The answer on screen is the one to the current query: not an older one kept while a new query waits and loads.
const isAnswerCurrent = (state: SearchState): boolean => state.answer?.query === state.query;
export const getIsAnswerCurrent = (): boolean => isAnswerCurrent(searchStore.getState());
export const useIsAnswerCurrent = (): boolean => useStore(searchStore, isAnswerCurrent);
