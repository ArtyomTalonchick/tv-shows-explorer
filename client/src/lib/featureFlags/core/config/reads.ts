import { featureFlagsConfig, type FeatureFlagsConfig } from "./featureFlagsConfig";

// What the app handed the flags. A read before the app configures them is a mistake of the start, and throws.
export const getFeatureFlagsConfig = (): FeatureFlagsConfig => {
    const config = featureFlagsConfig.current;
    if (config === null) {
        throw new Error("The feature flags are not configured: call configureFeatureFlags on start");
    }
    return config;
};
