import type { FlagsStore } from "./createFlagsStore";

const globalStore = globalThis as typeof globalThis & {
    flagsStoreState?: { current: FlagsStore | null };
};

// The store of the flags, made by the first read (`getFlagsStore`); `null` until then. It lives on `globalThis`, so
// the app keeps one store however its modules are loaded.
globalStore.flagsStoreState ??= { current: null };
export const flagsStoreState = globalStore.flagsStoreState;
