import { getToken } from "~/stores/adminStore";
import { loadUserHistory } from "~/tasks/activityAdmin/loadUserHistory";

// Reads the history of the user again, by the admin token the admin area keeps.
export const reloadUserHistory = async (id: string): Promise<void> => {
    await loadUserHistory({ id, token: getToken() });
};
