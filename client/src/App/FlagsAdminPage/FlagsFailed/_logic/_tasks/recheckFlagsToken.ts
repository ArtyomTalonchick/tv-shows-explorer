import { getToken } from "~/stores/flagsAdminStore";
import { checkFlagsToken } from "~/tasks/flags/checkFlagsToken";

// Checks the token of the link again: the one the last check kept.
export const recheckFlagsToken = async (): Promise<void> => {
    await checkFlagsToken(getToken());
};
