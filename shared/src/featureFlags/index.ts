// The API of the feature flags: the registry of the app's flags and the schema of their values. The kinds of a flag
// and the building of the schema stay inside until something outside needs them.
export { featureFlags, type FeatureFlagName } from "./featureFlags";
export { featureFlagsSchema, type FeatureFlags } from "./featureFlagsSchema";
