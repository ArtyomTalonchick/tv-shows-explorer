import type { z } from "zod";

// Takes new values of the flags, from whatever delivers them: values equal to the last ones change nothing for the
// readers, and every value is kept for the next visit.
export type SetFlags = (values: Record<string, unknown>) => void;

// What the app hands the flags on start (`configureFeatureFlags`): how it asks for their values now, how new values
// reach them while they are read, what a value of the app is and what holds before any is known.
export type FeatureFlagsConfig = {
    // Asks the server for the values of every flag; rejects when it failed. Called when the values are needed now:
    // on start (`ensureFeatureFlags`) and after a change (`refreshFeatureFlags`).
    getFlags: () => Promise<Record<string, unknown>>;
    // Starts handing new values to `setFlags`, called when the first reader comes; the function it returns stops it,
    // called when the last reader goes.
    watchFlags: (setFlags: SetFlags) => () => void;
    // The schema of the values: kept values it refuses are not read.
    schema: z.ZodType<Record<string, unknown>>;
    // The values read when none are kept and no answer has come.
    defaults: Record<string, unknown>;
};

const globalStore = globalThis as typeof globalThis & {
    featureFlagsConfig?: { current: FeatureFlagsConfig | null };
};

// What the app handed the flags (`FeatureFlagsConfig`); `null` until it does. It lives on `globalThis`, so the app
// keeps one however its modules are loaded.
globalStore.featureFlagsConfig ??= { current: null };
export const featureFlagsConfig = globalStore.featureFlagsConfig;
