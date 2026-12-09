import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { getFlagsPolling } from "../core/getFlagsPolling/getFlagsPolling";

// The value of a flag at this moment, for a one-off read outside a render. It starts no polling: with no component
// reading the flags it is the last value known, or the default before any answer. The values are the app's
// `FeatureFlags`: the schema of the config read them.
export const getFeatureFlag = <N extends FeatureFlagName>(name: N): FeatureFlags[N] => {
    const flags = getFlagsPolling().getSnapshot() as FeatureFlags;
    return flags[name];
};
