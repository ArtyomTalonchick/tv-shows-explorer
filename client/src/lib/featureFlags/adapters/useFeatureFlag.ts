import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { useSyncExternalStore } from "react";
import { featureFlagsPolling } from "./featureFlagsPolling";

// The value of a flag, kept up to date while the component is shown. The component re-renders only when this flag
// changes: the value read is the flag's own, not the object of every flag.
export const useFeatureFlag = <N extends FeatureFlagName>(name: N): FeatureFlags[N] => {
    return useSyncExternalStore(featureFlagsPolling.subscribe, () => featureFlagsPolling.getSnapshot()[name]);
};
