import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { featureFlagsPolling } from "./featureFlagsPolling";

// The value of a flag at this moment, for a one-off read outside a render. It starts no polling: with no component
// reading the flags it is the last value known, or the default before any answer.
export const getFeatureFlag = <N extends FeatureFlagName>(name: N): FeatureFlags[N] => {
    return featureFlagsPolling.getSnapshot()[name];
};
