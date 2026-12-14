import { refreshFeatureFlags } from "~/lib/featureFlags";
import { getStatus, setStatusInStore } from "../../_stores/flagsAdminStore";

// Reads the flags as the server holds them now, so the page does not show the defaults of the registry until the
// first poll. Once read, they are not read again on coming back to the page: the polling keeps them fresh, and they
// are the same for every admin link. The read never fails: a failed request keeps the last values.
export const ensureFlags = async (): Promise<void> => {
    if (getStatus() === "loaded") {
        return;
    }
    setStatusInStore("loading");
    await refreshFeatureFlags();
    setStatusInStore("loaded");
};
