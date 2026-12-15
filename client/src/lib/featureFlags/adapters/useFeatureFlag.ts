import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { useSyncExternalStore } from "react";
import { getFlagsStore } from "../core/getFlagsStore/getFlagsStore";

// The value of a flag, kept up to date while the component is shown. The component re-renders only when this flag
// changes: the value read is the flag's own, not the object of every flag. The values are the app's `FeatureFlags`:
// the schema of the config read them.
export const useFeatureFlag = <N extends FeatureFlagName>(name: N): FeatureFlags[N] => {
    const store = getFlagsStore();
    return useSyncExternalStore(store.subscribe, () => (store.getSnapshot() as FeatureFlags)[name]);
};
