import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";
import { deleteFlagsByName } from "~/lib/api";
import { refreshFeatureFlags } from "~/lib/featureFlags";
import { getToken } from "~/stores/adminStore";
import {
    forgetPendingInStore,
    getPendingByName,
    setPendingInStore,
} from "~/App/FlagsAdminPage/_stores/flagsAdminStore";

// Puts one flag back to its default with the token of the page's link. The control shows the default at once, while
// it is being saved, and the flags are read again before it lets go, so it does not jump back until the next poll. A
// failed request lets go too, so the control shows the saved value again, and rejects as `deleteFlagsByName` does.
// One save of a flag at a time: a call while a value of it is being saved does nothing.
export const deleteFlag = async (name: FeatureFlagName): Promise<void> => {
    if (getPendingByName(name) !== undefined) {
        return;
    }
    setPendingInStore(name, featureFlags[name].defaultValue);
    try {
        await deleteFlagsByName({ name, token: getToken() });
        await refreshFeatureFlags();
    } finally {
        forgetPendingInStore(name);
    }
};
