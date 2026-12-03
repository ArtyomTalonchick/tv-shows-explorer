import { featureFlagsSchema, type FeatureFlags } from "@tv-shows-explorer/shared";
import { getFlags } from "~/lib/api";
import { createPollingStore, type PollingStore } from "~/lib/polling";

// How often a visible tab asks for the flags: a change reaches it within about this time.
const FLAGS_POLL_INTERVAL = 3000;

const globalStore = globalThis as typeof globalThis & { featureFlagsPolling?: PollingStore<FeatureFlags> };

// The values of the flags, polled from the server while anyone reads them, the defaults of the registry until the
// first answer. It lives on `globalThis`, so the app keeps one polling however its modules are loaded.
globalStore.featureFlagsPolling ??= createPollingStore({
    load: () => getFlags({}),
    interval: FLAGS_POLL_INTERVAL,
    initial: featureFlagsSchema.parse({}),
});
export const featureFlagsPolling = globalStore.featureFlagsPolling;
