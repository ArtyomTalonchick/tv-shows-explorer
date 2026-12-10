import type { z } from "zod";

// What the app hands the flags on start (`configureFeatureFlags`): how it asks for their values, what a value of the
// app is and what holds before any is known, and how often a visible tab asks again.
export type FeatureFlagsConfig = {
    // Asks the server for the values of every flag; rejects when it failed.
    getFlags: () => Promise<Record<string, unknown>>;
    // The schema of the values: kept values it refuses are not read.
    schema: z.ZodType<Record<string, unknown>>;
    // The values read when none are kept and no answer has come.
    defaults: Record<string, unknown>;
    // How often a visible tab asks for the flags, in ms: a change reaches it within about this time.
    pollInterval: number;
};

const globalStore = globalThis as typeof globalThis & {
    featureFlagsConfig?: { current: FeatureFlagsConfig | null };
};

// What the app handed the flags (`FeatureFlagsConfig`); `null` until it does. It lives on `globalThis`, so the app
// keeps one however its modules are loaded.
globalStore.featureFlagsConfig ??= { current: null };
export const featureFlagsConfig = globalStore.featureFlagsConfig;
