import type { FeatureFlags } from "@tv-shows-explorer/shared";
import { featureFlagsStore } from "~/routes/_stores/featureFlagsStore/featureFlagsStore";

// The values of every flag, read from the store on every call: a change reaches the next poll.
export const readFlags = async (): Promise<FeatureFlags> => {
    return await featureFlagsStore.read();
};
