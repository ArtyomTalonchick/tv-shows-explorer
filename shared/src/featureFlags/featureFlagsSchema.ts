import { z } from "zod";
import { featureFlags, type FeatureFlagName } from "./featureFlags";

// The schema of each flag by its name, as the registry gives it.
type FlagsShape = { [K in FeatureFlagName]: (typeof featureFlags)[K]["schema"] };

// The values of every feature flag, built from the registry: a missing flag gets its default, an unknown one is
// dropped, a wrong value fails. `Object.fromEntries` loses the names of the keys, so the shape gets its type back.
const shape = Object.fromEntries(Object.entries(featureFlags).map(([name, definition]) => [name, definition.schema]));
export const featureFlagsSchema = z.object(shape as FlagsShape);

export type FeatureFlags = z.infer<typeof featureFlagsSchema>;
