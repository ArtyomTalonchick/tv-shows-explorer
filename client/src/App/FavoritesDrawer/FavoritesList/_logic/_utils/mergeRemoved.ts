import type { Favorite } from "@tv-shows-explorer/shared";

// The favorites and the shows removed since the list opened, each in its place: the newest first. A removed show
// that is a favorite again (put back) is listed once, as the favorite.
export const mergeRemoved = (favorites: Favorite[], removed: Favorite[]): Favorite[] => {
    const gone = removed.filter(({ id }) => !favorites.some((favorite) => favorite.id === id));
    return [...favorites, ...gone].sort((a, b) => b.addedAt - a.addedAt);
};
