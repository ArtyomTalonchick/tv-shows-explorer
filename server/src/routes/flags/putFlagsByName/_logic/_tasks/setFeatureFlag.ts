import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { featureFlagsStore } from "~/routes/_stores/featureFlagsStore/featureFlagsStore";

// Sets the value of one flag, already checked by the schema of that flag; the next read of the flags answers it.
export const setFeatureFlag = async <N extends FeatureFlagName>(name: N, value: FeatureFlags[N]): Promise<void> => {
    await featureFlagsStore.set(name, value);
};
