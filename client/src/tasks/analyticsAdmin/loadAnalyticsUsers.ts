import { getAnalyticsUsers } from "~/lib/api";
import { setTokenInStore } from "~/stores/adminStore";
import {
    getUsersRequest,
    setAnonymousInStore,
    setUsersInStore,
    setUsersRequestInStore,
    setUsersStatusInStore,
} from "~/stores/analyticsAdminStore";

// Reads the users with analytics by the admin token of the link the page was opened by, and keeps the token for the
// requests that follow. The latest call wins: it cancels the request on its way, and an answer to a request no longer
// current changes nothing.
export const loadAnalyticsUsers = async (token: string): Promise<void> => {
    getUsersRequest()?.abort();
    const controller = new AbortController();
    setUsersRequestInStore(controller);
    setTokenInStore(token);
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
    } catch (error) {
        if (isCurrent()) {
            throw error;
        }
    }
};
