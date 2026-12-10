import type { PollingStore } from "~/lib/polling";
import { getFeatureFlagsConfig } from "../config";
import { createFlagsPolling } from "./createFlagsPolling";
import { flagsPolling } from "./flagsPolling";

// The polling of the flags (`createFlagsPolling`), made by the first read from the config the app handed in.
export const getFlagsPolling = (): PollingStore<Record<string, unknown>> => {
    const config = getFeatureFlagsConfig();
    flagsPolling.current ??= createFlagsPolling(config);
    return flagsPolling.current;
};
