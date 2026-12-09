import type { Favorite, Show } from "@tv-shows-explorer/shared";
import { putFavoritesById } from "~/lib/api";
import { addFavoriteInStore, getRemovedById, removeFavoriteInStore } from "~/stores/favoritesStore";

// The favorite the store shows for a show until the server answers its own.
const toFavorite = (
    { id, name, genres, premiered, ended, image, url }: Omit<Show, "rating">,
    addedAt: number,
): Favorite => {
    return { id, name, genres, premiered, ended, image, url, addedAt };
};

// Adds the show to the browser's favorites: the store shows it at once, and a failed request takes it out again and
// rejects as `putFavoritesById` does. The server's answer is not put into the store: the show is already there,
// and a removal made meanwhile must not be undone by it. A new show goes to the top; one removed since the list last
// opened goes back to its place, with its old `addedAt`.
export const addFavorite = async (show: Omit<Show, "rating">): Promise<void> => {
    const addedAt = getRemovedById(show.id)?.addedAt ?? Date.now();
    addFavoriteInStore(toFavorite(show, addedAt));

    try {
        await putFavoritesById({ id: show.id, addedAt });
    } catch (error) {
        removeFavoriteInStore(show.id);
        throw error;
    }
};
