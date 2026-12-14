import { getActivityUsers } from "~/lib/api";
import {
    getUsersRequest,
    getUsersStatus,
    getUsersToken,
    setGuestsInStore,
    setUsersInStore,
    setUsersRequestInStore,
    setUsersStatusInStore,
    setUsersTokenInStore,
} from "~/stores/activityUsersStore";

// Reads the users with activity by the admin token of the link the page was opened by, unless they are read or being
// read by that token already: coming back to the page shows them at once. A failed read and another link read them
// again. The latest call wins: it cancels the request on its way, and an answer or a failure of a request no longer
// current changes nothing. A request that fails, for any reason, is `failed`: a refused token is told by the admin
// area, not by the page.
export const ensureActivityUsers = async (token: string): Promise<void> => {
    const known = token === getUsersToken() && getUsersStatus() !== "failed";
    if (known) {
        return;
    }
    getUsersRequest()?.abort();
    const controller = new AbortController();
    setUsersRequestInStore(controller);
    setUsersTokenInStore(token);
    setUsersStatusInStore("loading");

    const isCurrent = (): boolean => getUsersRequest() === controller;
    try {
        const { guests, users } = await getActivityUsers({ token, signal: controller.signal });
        if (!isCurrent()) {
            return;
        }
        setGuestsInStore(guests);
        setUsersInStore(users);
        setUsersStatusInStore("loaded");
        setUsersRequestInStore(null);
    } catch {
        if (!isCurrent()) {
            return;
        }
        setUsersStatusInStore("failed");
        setUsersRequestInStore(null);
    }
};
