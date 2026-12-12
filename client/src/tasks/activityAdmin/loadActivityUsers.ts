import { getActivityUsers } from "~/lib/api";
import {
    getUsersRequest,
    setGuestsInStore,
    setUsersInStore,
    setUsersRequestInStore,
    setUsersStatusInStore,
} from "~/stores/activityUsersStore";

// Reads the users with activity by the admin token of the link the page was opened by. The latest call wins: it
// cancels the request on its way, and an answer or a failure of a request no longer current changes nothing. A request
// that fails, for any reason, is `failed`: a refused token is told by the admin area, not by the page.
export const loadActivityUsers = async (token: string): Promise<void> => {
    getUsersRequest()?.abort();
    const controller = new AbortController();
    setUsersRequestInStore(controller);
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
