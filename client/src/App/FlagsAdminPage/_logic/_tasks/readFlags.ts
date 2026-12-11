import { refreshFeatureFlags } from "~/lib/featureFlags";
import { setStatusInStore } from "../../_stores/flagsAdminStore";

// Reads the flags as the server holds them now, so the page does not show the defaults of the registry until the
// first poll. The read never fails: a failed request keeps the last values.
export const readFlags = async (): Promise<void> => {
    setStatusInStore("loading");
    await refreshFeatureFlags();
    setStatusInStore("loaded");
};
