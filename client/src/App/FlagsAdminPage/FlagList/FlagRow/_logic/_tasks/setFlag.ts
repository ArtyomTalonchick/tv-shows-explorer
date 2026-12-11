import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { putFlagsByName } from "~/lib/api";
import { refreshFeatureFlags } from "~/lib/featureFlags";
import { getToken } from "~/stores/adminStore";
import {
    forgetPendingInStore,
    getPendingByName,
    setPendingInStore,
} from "~/App/FlagsAdminPage/_stores/flagsAdminStore";

// A new value of one flag, typed by its name: a choice flag takes one of its options, a toggle a boolean.
export type FlagChange<N extends FeatureFlagName> = {
    name: N;
    value: FeatureFlags[N];
};

// Saves the value of one flag with the token of the page's link. The control shows the value at once, while it is
// being saved, and the flags are read again before it lets go, so it does not jump back until the next poll. A
// failed request lets go too, so the control shows the saved value again, and rejects as `putFlagsByName` does.
// One save of a flag at a time: a call while its value is being saved does nothing.
export const setFlag = async <N extends FeatureFlagName>({ name, value }: FlagChange<N>): Promise<void> => {
    if (getPendingByName(name) !== undefined) {
        return;
    }
    setPendingInStore(name, value);
    try {
        await putFlagsByName({ name, value, token: getToken() });
        await refreshFeatureFlags();
    } finally {
        forgetPendingInStore(name);
    }
};
