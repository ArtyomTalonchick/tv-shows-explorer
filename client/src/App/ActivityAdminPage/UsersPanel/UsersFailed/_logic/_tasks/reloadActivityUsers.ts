import { getToken } from "~/stores/adminStore";
import { ensureActivityUsers } from "~/tasks/activityAdmin/ensureActivityUsers";

// Reads the users again, by the admin token the admin area keeps.
export const reloadActivityUsers = async (): Promise<void> => {
    await ensureActivityUsers(getToken());
};
