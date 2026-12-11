import { getToken } from "~/stores/adminStore";
import { loadActivityUsers } from "~/tasks/activityAdmin/loadActivityUsers";

// Reads the users again, by the admin token the admin area keeps.
export const reloadActivityUsers = async (): Promise<void> => {
    await loadActivityUsers(getToken());
};
