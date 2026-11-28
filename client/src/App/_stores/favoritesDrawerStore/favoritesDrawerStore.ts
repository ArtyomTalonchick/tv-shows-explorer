import { createStore } from "zustand/vanilla";

export type FavoritesDrawerState = {
    isOpen: boolean;
};

export const favoritesDrawerStore = createStore<FavoritesDrawerState>()(() => ({
    isOpen: false,
}));
