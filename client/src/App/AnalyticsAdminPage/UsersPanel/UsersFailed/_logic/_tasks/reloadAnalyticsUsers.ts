import { getToken } from "~/stores/adminStore";
import { loadAnalyticsUsers } from "~/tasks/analyticsAdmin/loadAnalyticsUsers";

// Reads the users again, by the admin token the admin area keeps.
export const reloadAnalyticsUsers = async (): Promise<void> => {
    await loadAnalyticsUsers(getToken());
};
