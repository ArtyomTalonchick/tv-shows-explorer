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
import { requestLatest } from "./requestLatest";

// Reads the users with activity by the admin token of the link the page was opened by, unless they are read or being
// read by that token already: coming back to the page shows them at once. A failed read and another link read them
// again. The latest call wins (`requestLatest`). A request that fails, for any reason, is `failed`: a refused token is
// told by the admin area, not by the page.
export const ensureActivityUsers = async (token: string): Promise<void> => {
    const known = token === getUsersToken() && getUsersStatus() !== "failed";
    if (known) {
        return;
    }
    setUsersTokenInStore(token);
    await requestLatest({
        getRequest: getUsersRequest,
        setRequest: setUsersRequestInStore,
        setStatus: setUsersStatusInStore,
        send: (signal) => getActivityUsers({ token, signal }),
        keep: ({ guests, users }) => {
            setGuestsInStore(guests);
            setUsersInStore(users);
            setUsersStatusInStore("loaded");
        },
    });
};
