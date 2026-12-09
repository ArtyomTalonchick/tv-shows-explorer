import { getFlagsPolling } from "./getFlagsPolling/getFlagsPolling";

// Asks for the flags now, not at the next poll, and resolves when their values are read: a page that has just
// changed a flag shows the change at once. It never rejects: a failed request keeps the last values.
export const refreshFeatureFlags = async (): Promise<void> => {
    await getFlagsPolling().refresh();
};
