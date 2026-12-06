import { featureFlagsSchema, type FeatureFlags } from "@tv-shows-explorer/shared";
import { getFlags } from "~/lib/api";
import { createPollingStore, type PollingStore } from "~/lib/polling";
import { readStoredValue, storeValue } from "~/lib/localStore";

// How often a visible tab asks for the flags: a change reaches it within about this time.
const FLAGS_POLL_INTERVAL = 3000;

// Where the browser keeps the last values of the flags, to start from them on the next visit.
const STORED_FLAGS_KEY = "featureFlags";

const globalStore = globalThis as typeof globalThis & { featureFlagsPolling?: PollingStore<FeatureFlags> };

// The values of the flags, polled from the server while anyone reads them; until the first answer, the values kept
// from the last visit, or the defaults of the registry when none are kept or the schema refuses them. Each answer is
// kept for the next visit. It lives on `globalThis`, so the app keeps one polling however its modules are loaded.
globalStore.featureFlagsPolling ??= createPollingStore({
    load: async () => {
        const flags = await getFlags({});
        storeValue(STORED_FLAGS_KEY, flags);
        return flags;
    },
    interval: FLAGS_POLL_INTERVAL,
    initial: readStoredValue(STORED_FLAGS_KEY, featureFlagsSchema, featureFlagsSchema.parse({})),
});
export const featureFlagsPolling = globalStore.featureFlagsPolling;
