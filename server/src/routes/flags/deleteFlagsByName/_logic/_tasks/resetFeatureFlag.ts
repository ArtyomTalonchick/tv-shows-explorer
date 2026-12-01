import type { FeatureFlagName } from "@tv-shows-explorer/shared";
import { featureFlagsStore } from "~/routes/_stores/featureFlagsStore/featureFlagsStore";

// Puts one flag back to its default: its stored value is removed, so the next read of the flags gives the default.
export const resetFeatureFlag = async (name: FeatureFlagName): Promise<void> => {
    await featureFlagsStore.reset(name);
};
