import { getToken } from "~/stores/adminStore";
import { ensureUserHistory } from "~/tasks/activityAdmin/ensureUserHistory";

// Reads the history of the user again, by the admin token the admin area keeps.
export const reloadUserHistory = async (id: string): Promise<void> => {
    await ensureUserHistory({ id, token: getToken() });
};
