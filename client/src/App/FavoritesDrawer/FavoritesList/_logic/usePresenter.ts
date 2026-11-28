import type { Favorite } from "@tv-shows-explorer/shared";
import { useFavorites, useRemoved } from "~/stores/favoritesStore";

type UsePresenterResult = {
    // The favorites and the shows removed since the list opened, each in its place: the newest first.
    favorites: Favorite[];
};

export const usePresenter = (): UsePresenterResult => {
    const favorites = useFavorites();
    const removed = useRemoved();

    const gone = removed.filter(({ id }) => !favorites.some((favorite) => favorite.id === id));
    return { favorites: [...favorites, ...gone].sort((a, b) => b.addedAt - a.addedAt) };
};
