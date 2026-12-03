import type { ApiSessionState } from "./types";

const globalStore = globalThis as typeof globalThis & { apiSessionState?: ApiSessionState };

// The state of the requests of the user (`ApiSessionState`). It lives on `globalThis`, so the app keeps one state
// however its modules are loaded.
globalStore.apiSessionState ??= {
    getAccessToken: () => null,
    refreshSession: async () => {},
    refresh: null,
};
export const apiSessionState = globalStore.apiSessionState;
