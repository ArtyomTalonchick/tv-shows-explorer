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
