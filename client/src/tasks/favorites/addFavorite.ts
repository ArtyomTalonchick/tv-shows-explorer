import type { Show } from "@tv-shows-explorer/shared";
import { putFavoritesById } from "~/lib/api";
import { addFavoriteInStore, getRemovedById, removeFavoriteInStore } from "~/stores/favoritesStore";
import { fetchAsUser } from "~/tasks/session/fetchAsUser";
import { toFavorite } from "./toFavorite";

// Adds the show to the browser's favorites: the store shows it at once, and a failed request takes it out again and
// rejects as `fetchAsUser` does. The server's answer is not put into the store: the show is already there,
// and a removal made meanwhile must not be undone by it. A new show goes to the top; one removed since the list last
// opened goes back to its place, with its old `addedAt`.
export const addFavorite = async (show: Omit<Show, "rating">): Promise<void> => {
    const addedAt = getRemovedById(show.id)?.addedAt ?? Date.now();
    addFavoriteInStore(toFavorite(show, addedAt));

    try {
        await fetchAsUser((accessToken) => putFavoritesById({ id: show.id, addedAt, accessToken }));
    } catch (error) {
        removeFavoriteInStore(show.id);
        throw error;
    }
};
