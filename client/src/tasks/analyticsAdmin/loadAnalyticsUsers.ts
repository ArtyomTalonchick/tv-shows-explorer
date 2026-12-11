import { getAnalyticsUsers } from "~/lib/api";
import {
    getUsersRequest,
    setAnonymousInStore,
    setUsersInStore,
    setUsersRequestInStore,
    setUsersStatusInStore,
} from "~/stores/analyticsUsersStore";

// Reads the users with analytics by the admin token of the link the page was opened by. The latest call wins: it
// cancels the request on its way, and an answer or a failure of a request no longer current changes nothing. A request
// that fails, for any reason, is `failed`: a refused token is told by the admin area, not by the page.
export const loadAnalyticsUsers = async (token: string): Promise<void> => {
    getUsersRequest()?.abort();
    const controller = new AbortController();
    setUsersRequestInStore(controller);
    setUsersStatusInStore("loading");

    const isCurrent = (): boolean => getUsersRequest() === controller;
    try {
        const { anonymous, users } = await getAnalyticsUsers({ token, signal: controller.signal });
        if (!isCurrent()) {
            return;
        }
        setAnonymousInStore(anonymous);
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
