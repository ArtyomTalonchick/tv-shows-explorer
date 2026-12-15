import type { Favorite } from "@tv-shows-explorer/shared";
import { useFavorites, useRemoved } from "~/stores/favoritesStore";
import { mergeRemoved } from "./_utils/mergeRemoved";

type UsePresenterResult = {
    // The favorites and the shows removed since the list opened, each in its place: the newest first.
    favorites: Favorite[];
};

export const usePresenter = (): UsePresenterResult => {
    const favorites = useFavorites();
    const removed = useRemoved();

    return { favorites: mergeRemoved(favorites, removed) };
};
