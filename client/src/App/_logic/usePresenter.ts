import { useIsSignedIn } from "~/stores/sessionStore";
import { useLoadFavoritesOnStart } from "./useLoadFavoritesOnStart";
import { useWakeServerOnStart } from "./useWakeServerOnStart";

type UsePresenterResult = {
    // A signed-in user is sent from the sign-in and sign-up pages to the search.
    isSignedIn: boolean;
};

// The app on start: it wakes the server and loads the favorites, and it knows whether the user is signed in. The kept
// session is refreshed by its first request answered 401 (`fetchAsUser`), not on start.
export const usePresenter = (): UsePresenterResult => {
    useWakeServerOnStart();
    useLoadFavoritesOnStart();
    const isSignedIn = useIsSignedIn();

    return { isSignedIn };
};
