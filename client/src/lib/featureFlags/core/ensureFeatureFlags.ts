import { getFlagsPolling } from "./getFlagsPolling/getFlagsPolling";

// Resolves when the values of the flags are known: the first answer is read, or it failed and the defaults stay. It
// asks for them if no one has, and waits for the request on its way; once they are known, it resolves at once. Called
// on the app's start, and by what must not act on the defaults before the answer. It never rejects.
export const ensureFeatureFlags = async (): Promise<void> => {
    await getFlagsPolling().ready();
};
