import { readStoredValue, storeValue } from "~/lib/localStore";
import { createPollingStore, type PollingStore } from "~/lib/polling";
import type { FeatureFlagsConfig } from "../featureFlagsConfig";

// Where the browser keeps the last values of the flags, to start from them on the next visit.
const STORED_FLAGS_KEY = "featureFlags";

// The values of the flags, polled with `getFlags` while anyone reads them; until the first answer, the values kept
// from the last visit, or `defaults` when none are kept or the schema refuses them. Each answer is kept for the next
// visit.
export const createFlagsPolling = ({
    getFlags,
    schema,
    defaults,
    pollInterval,
}: FeatureFlagsConfig): PollingStore<Record<string, unknown>> => {
    return createPollingStore({
        load: async () => {
            const flags = await getFlags();
            storeValue(STORED_FLAGS_KEY, flags);
            return flags;
        },
        interval: pollInterval,
        initial: readStoredValue(STORED_FLAGS_KEY, schema, defaults),
    });
};
