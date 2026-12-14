import { useLoadFavoritesOnStart } from "./useLoadFavoritesOnStart";
import { useWakeServerOnStart } from "./useWakeServerOnStart";

// The app on start: it wakes the server and loads the favorites. The kept session is refreshed by its first request
// answered 401 (`lib/api`), not on start.
export const usePresenter = (): void => {
    useWakeServerOnStart();
    useLoadFavoritesOnStart();
};
