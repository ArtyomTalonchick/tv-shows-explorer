import { featureFlagsSchema } from "@tv-shows-explorer/shared";
import { getFlags } from "~/lib/api";
import { configureFeatureFlags, type FeatureFlagsConfig } from "~/lib/featureFlags";
import { repeatWhileVisible } from "~/lib/pageVisibility";

// How often a visible tab asks for the flags: a change reaches it within about this time.
const FLAGS_POLL_INTERVAL = 3000;

// Polls the flags every 3 s while a visible page reads them, into `setFlags`. A failed request hands nothing, so the
// last values stay until the next poll.
const watchFlags: FeatureFlagsConfig["watchFlags"] = (setFlags) => {
    return repeatWhileVisible(async () => setFlags(await getFlags()), FLAGS_POLL_INTERVAL);
};

// Connects `lib/featureFlags` to the app: the values of the registry, asked of the server with no session and polled
// while a visible page reads them, and its defaults until they are known. Called once on start, before the first read
// of a flag (`main.tsx`).
export const connectFeatureFlags = (): void => {
    configureFeatureFlags({
        getFlags,
        watchFlags,
        schema: featureFlagsSchema,
        defaults: featureFlagsSchema.parse({}),
    });
};
