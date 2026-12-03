// How the refresh given to `configureApiSession` sends its request: `lib/api` hands it `refreshRequestHandler`, so
// the refresh needs to know nothing of the server's status codes.
export type RefreshRequestHandler = <T>(refreshRequest: () => Promise<T>) => Promise<T | null>;

// The whole state of the requests of the user: how the app gives the session (`configureApiSession`; a guest's before
// that: no token, nothing to refresh), and the refresh that runs, shared by every request answered 401 meanwhile.
export type ApiSessionState = {
    // The access token at the moment of the request; `null` for a guest.
    getAccessToken: () => string | null;
    // Gets a new session when the access token has run out, sending its request through `handler`. The token it
    // brings is read again through `getAccessToken`; one that rejects brings none.
    refreshSession: (handler: RefreshRequestHandler) => Promise<void>;
    // `null` when no refresh runs.
    refresh: Promise<void> | null;
};
