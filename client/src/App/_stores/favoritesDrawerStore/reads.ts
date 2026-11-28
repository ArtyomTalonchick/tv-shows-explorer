import { useStore } from "zustand";
import { favoritesDrawerStore, type FavoritesDrawerState } from "./favoritesDrawerStore";

// The favourites list is open over the page: the button of either screen opens it.
const isDrawerOpen = (state: FavoritesDrawerState): boolean => state.isOpen;
export const getIsDrawerOpen = (): boolean => isDrawerOpen(favoritesDrawerStore.getState());
export const useIsDrawerOpen = (): boolean => useStore(favoritesDrawerStore, isDrawerOpen);
