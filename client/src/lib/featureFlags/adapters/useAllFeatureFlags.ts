import type { FeatureFlags } from "@tv-shows-explorer/shared";
import { useSyncExternalStore } from "react";
import { getFlagsStore } from "../core/getFlagsStore/getFlagsStore";

// The values of every flag, kept up to date while the component is shown. The component re-renders when any flag
// changes: an answer equal to the last one keeps the same object. The values are the app's `FeatureFlags`: the schema
// of the config read them.
export const useAllFeatureFlags = (): FeatureFlags => {
    const store = getFlagsStore();
    return useSyncExternalStore(store.subscribe, store.getSnapshot) as FeatureFlags;
};
