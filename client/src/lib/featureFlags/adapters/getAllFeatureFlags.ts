import type { FeatureFlags } from "@tv-shows-explorer/shared";
import { getFlagsPolling } from "../core/getFlagsPolling/getFlagsPolling";

// The values of every flag at this moment, for a one-off read outside a render. It starts no polling, as
// `getFeatureFlag`. The values are the app's `FeatureFlags`: the schema of the config read them.
export const getAllFeatureFlags = (): FeatureFlags => {
    return getFlagsPolling().getSnapshot() as FeatureFlags;
};
