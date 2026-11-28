import type { Favorite } from "@tv-shows-explorer/shared";
import { favoritesStore } from "./favoritesStore";

export const setFavoritesInStore = (favorites: Favorite[]): void => {
    favoritesStore.setState({ favorites });
};

// Puts the favorite in its place by `addedAt`, replacing the one with its id.
export const addFavoriteInStore = (favorite: Favorite): void => {
    favoritesStore.setState(({ favorites }) => {
        const others = favorites.filter(({ id }) => id !== favorite.id);
        const older = others.findIndex(({ addedAt }) => addedAt < favorite.addedAt);
        const at = older === -1 ? others.length : older;
        return { favorites: [...others.slice(0, at), favorite, ...others.slice(at)] };
    });
};

// A show that is not there changes nothing.
export const removeFavoriteInStore = (id: number): void => {
    favoritesStore.setState(({ favorites }) => ({ favorites: favorites.filter((favorite) => favorite.id !== id) }));
};

// Keeps a removed favorite, replacing the one with its id.
export const rememberRemovedInStore = (favorite: Favorite): void => {
    favoritesStore.setState(({ removed }) => ({
        removed: [...removed.filter(({ id }) => id !== favorite.id), favorite],
    }));
};

// A show that is not there changes nothing.
export const forgetRemovedInStore = (id: number): void => {
    favoritesStore.setState(({ removed }) => ({ removed: removed.filter((favorite) => favorite.id !== id) }));
};

// The list opens without the rows removed last time.
export const clearRemovedInStore = (): void => {
    favoritesStore.setState({ removed: [] });
};
