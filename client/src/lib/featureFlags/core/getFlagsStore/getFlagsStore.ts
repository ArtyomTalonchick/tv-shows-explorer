import { getFeatureFlagsConfig } from "../config";
import { createFlagsStore, type FlagsStore } from "./createFlagsStore";
import { flagsStoreState } from "./flagsStoreState";

// The store of the flags (`createFlagsStore`), made by the first read from the config the app handed in.
export const getFlagsStore = (): FlagsStore => {
    const config = getFeatureFlagsConfig();
    flagsStoreState.current ??= createFlagsStore(config);
    return flagsStoreState.current;
};
