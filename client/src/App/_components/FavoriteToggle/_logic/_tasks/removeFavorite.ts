import type { Favorite } from "@tv-shows-explorer/shared";
import { deleteFavoritesById } from "~/lib/api";
import {
    addFavoriteInStore,
    forgetRemovedInStore,
    rememberRemovedInStore,
    removeFavoriteInStore,
} from "~/stores/favoritesStore";

// Removes the show from the browser's favorites: the store drops it at once, and a failed request puts it back in its
// place and rejects as `deleteFavoritesById` does. The show is kept as removed until the favourites list opens
// again, so its row stays there and a show put back takes its old place.
export const removeFavorite = async (favorite: Favorite): Promise<void> => {
    removeFavoriteInStore(favorite.id);
    rememberRemovedInStore(favorite);

    try {
        await deleteFavoritesById({ id: favorite.id });
    } catch (error) {
        addFavoriteInStore(favorite);
        forgetRemovedInStore(favorite.id);
        throw error;
    }
};
