import { featureFlags, type FeatureFlagName } from "@tv-shows-explorer/shared";

// Every flag of the registry, in its order: a new flag gets its row and its skeleton with no code of its own.
// `Object.keys` loses the names of the keys, so the list gets its type back.
export const FLAG_NAMES = Object.keys(featureFlags) as FeatureFlagName[];
