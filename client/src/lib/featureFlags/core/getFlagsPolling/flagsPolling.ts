import type { PollingStore } from "~/lib/polling";

const globalStore = globalThis as typeof globalThis & {
    flagsPolling?: { current: PollingStore<Record<string, unknown>> | null };
};

// The polling of the flags, made by the first read (`getFlagsPolling`); `null` until then. It lives on `globalThis`,
// so the app keeps one polling however its modules are loaded.
globalStore.flagsPolling ??= { current: null };
export const flagsPolling = globalStore.flagsPolling;
