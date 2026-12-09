import { featureFlagsConfig, type FeatureFlagsConfig } from "./featureFlagsConfig";

// Hands the flags what they take from the app (`FeatureFlagsConfig`), replacing what was handed before. Called once on
// start, before the first read; the module knows no flag and no request of its own.
export const configureFeatureFlags = (config: FeatureFlagsConfig): void => {
    featureFlagsConfig.current = config;
};
