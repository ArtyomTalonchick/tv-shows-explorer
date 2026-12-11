import { getToken } from "~/stores/adminStore";
import { checkAdminToken } from "~/tasks/admin/checkAdminToken";

// Checks the token of the link again: the one the last check kept.
export const recheckAdminToken = async (): Promise<void> => {
    await checkAdminToken(getToken());
};
