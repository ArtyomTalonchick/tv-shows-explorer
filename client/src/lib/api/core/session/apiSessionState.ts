// The whole state of the requests of the user: how the app gives the session (`configureApiSession`; a guest's before
// that: no token, nothing to refresh), and the refresh that runs, shared by every request answered 401 meanwhile.
export type ApiSessionState = {
    // The access token at the moment of the request; `null` for a guest.
    getAccessToken: () => string | null;
    // Gets a new session when the access token has run out. The token it brings is read again through
    // `getAccessToken`; one that rejects brings none.
    refreshSession: () => Promise<void>;
    // `null` when no refresh runs.
    refresh: Promise<void> | null;
};

const globalStore = globalThis as typeof globalThis & { apiSessionState?: ApiSessionState };

// The state of the requests of the user (`ApiSessionState`). It lives on `globalThis`, so the app keeps one state
// however its modules are loaded.
globalStore.apiSessionState ??= {
    getAccessToken: () => null,
    refreshSession: async () => {},
    refresh: null,
};
export const apiSessionState = globalStore.apiSessionState;
