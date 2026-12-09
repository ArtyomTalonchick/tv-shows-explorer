import { featureFlagsSchema } from "@tv-shows-explorer/shared";
import { getFlags } from "~/lib/api";
import { configureFeatureFlags } from "~/lib/featureFlags";

// How often a visible tab asks for the flags: a change reaches it within about this time.
const FLAGS_POLL_INTERVAL = 3000;

// Connects `lib/featureFlags` to the app: the values of the registry, asked of the server with no session, and its
// defaults until they are known. Called once on start, before the first read of a flag (`main.tsx`).
export const connectFeatureFlags = (): void => {
    configureFeatureFlags({
        getFlags: () => getFlags({}),
        schema: featureFlagsSchema,
        defaults: featureFlagsSchema.parse({}),
        pollInterval: FLAGS_POLL_INTERVAL,
    });
};
