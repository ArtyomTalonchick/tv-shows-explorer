import type { PollingStore } from "~/lib/polling";

const globalStore = globalThis as typeof globalThis & {
    flagsPollingState?: { current: PollingStore<Record<string, unknown>> | null };
};

// The polling of the flags, made by the first read (`getFlagsPolling`); `null` until then. It lives on `globalThis`,
// so the app keeps one polling however its modules are loaded.
globalStore.flagsPollingState ??= { current: null };
export const flagsPollingState = globalStore.flagsPollingState;
