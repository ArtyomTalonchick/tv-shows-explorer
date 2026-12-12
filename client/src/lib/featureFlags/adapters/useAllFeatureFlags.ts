import type { FeatureFlags } from "@tv-shows-explorer/shared";
import { useSyncExternalStore } from "react";
import { getFlagsPolling } from "../core/getFlagsPolling/getFlagsPolling";

// The values of every flag, kept up to date while the component is shown. The component re-renders when any flag
// changes: an answer equal to the last one keeps the same object. The values are the app's `FeatureFlags`: the schema
// of the config read them.
export const useAllFeatureFlags = (): FeatureFlags => {
    const polling = getFlagsPolling();
    return useSyncExternalStore(polling.subscribe, polling.getSnapshot) as FeatureFlags;
};
