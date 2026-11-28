import type { Favorite } from "@tv-shows-explorer/shared";
import { createStore } from "zustand/vanilla";

export type FavoritesState = {
    favorites: Favorite[];
    removed: Favorite[];
};

export const favoritesStore = createStore<FavoritesState>()(() => ({
    favorites: [],
    removed: [],
}));
