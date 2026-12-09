import type { PollingStore } from "~/lib/polling";
import { featureFlagsConfig } from "../featureFlagsConfig";
import { createFlagsPolling } from "./createFlagsPolling";
import { flagsPolling } from "./flagsPolling";

// The polling of the flags (`createFlagsPolling`), made by the first read from the config the app handed in. A read
// before the app configures the flags is a mistake of the start, and throws.
export const getFlagsPolling = (): PollingStore<Record<string, unknown>> => {
    const config = featureFlagsConfig.current;
    if (config === null) {
        throw new Error("The feature flags are not configured: call configureFeatureFlags on start");
    }
    flagsPolling.current ??= createFlagsPolling(config);
    return flagsPolling.current;
};
