import type { Favorite } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import { favoritesStore, type FavoritesState } from "./favoritesStore";

// The browser's favorites, the newest first: the list the server last answered, with the changes it answered since;
// empty until the first answer.
const favorites = (state: FavoritesState): Favorite[] => state.favorites;
export const getFavorites = (): Favorite[] => favorites(favoritesStore.getState());
export const useFavorites = (): Favorite[] => useStore(favoritesStore, favorites);

const favoritesCount = (state: FavoritesState): number => state.favorites.length;
export const getFavoritesCount = (): number => favoritesCount(favoritesStore.getState());
export const useFavoritesCount = (): number => useStore(favoritesStore, favoritesCount);

// The favorite with this show id, or `null` when the show is not one.
const favoriteById =
    (id: number) =>
    (state: FavoritesState): Favorite | null =>
        state.favorites.find((favorite) => favorite.id === id) ?? null;
export const getFavoriteById = (id: number): Favorite | null => favoriteById(id)(favoritesStore.getState());
export const useFavoriteById = (id: number): Favorite | null => useStore(favoritesStore, favoriteById(id));

// The favorites removed since the favourites list last opened: their rows stay in the list, shown as removed, and a
// show put back takes its old place.
const removed = (state: FavoritesState): Favorite[] => state.removed;
export const getRemoved = (): Favorite[] => removed(favoritesStore.getState());
export const useRemoved = (): Favorite[] => useStore(favoritesStore, removed);

const removedCount = (state: FavoritesState): number => state.removed.length;
export const getRemovedCount = (): number => removedCount(favoritesStore.getState());
export const useRemovedCount = (): number => useStore(favoritesStore, removedCount);

// The removed favorite with this show id, or `null` when the show was not removed since the list opened.
const removedById =
    (id: number) =>
    (state: FavoritesState): Favorite | null =>
        state.removed.find((favorite) => favorite.id === id) ?? null;
export const getRemovedById = (id: number): Favorite | null => removedById(id)(favoritesStore.getState());
export const useRemovedById = (id: number): Favorite | null => useStore(favoritesStore, removedById(id));
