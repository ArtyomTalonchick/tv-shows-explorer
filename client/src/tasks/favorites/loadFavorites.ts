import { favoriteSchema } from "@tv-shows-explorer/shared";
import { z } from "zod";
import { setFavoritesInStore } from "~/stores/favoritesStore";
import { useSessionStore } from "~/stores/useSessionStore";
import { sendFavoritesRequest } from "./sendFavoritesRequest";

// Loads the signed-in user's favorites into the store; a guest has none, and nothing is asked. Rejects as
// `sendFavoritesRequest` does, and when `signal` aborts; the store then stays as it was.
export const loadFavorites = async (signal?: AbortSignal): Promise<void> => {
    if (useSessionStore.getState().session === null) {
        setFavoritesInStore([]);
        return;
    }

    const favorites = await sendFavoritesRequest({ method: "GET", signal }, z.array(favoriteSchema));
    setFavoritesInStore(favorites);
};
