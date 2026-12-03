import { getFavorites } from "~/lib/api";
import { setFavoritesInStore } from "~/stores/favoritesStore";
import { getIsSignedIn } from "~/stores/sessionStore";
import { fetchAsUser } from "~/tasks/session/fetchAsUser";

// Loads the signed-in user's favorites into the store; a guest has none, and nothing is asked. Rejects as
// `fetchAsUser` does, and when `signal` aborts; the store then stays as it was. A user signed out by the
// request — their refresh token refused — is a guest with no favourites, not a failure: it resolves. A hotfix of
// this task alone (#86), to be replaced by one handling of a session that ends during any request (#105).
export const loadFavorites = async (signal?: AbortSignal): Promise<void> => {
    if (!getIsSignedIn()) {
        setFavoritesInStore([]);
        return;
    }

    try {
        const favorites = await fetchAsUser((accessToken) => getFavorites({ accessToken, signal }), signal);
        setFavoritesInStore(favorites);
    } catch (error) {
        if (getIsSignedIn()) {
            throw error;
        }
    }
};
