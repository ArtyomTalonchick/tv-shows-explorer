// What every adapter of the API takes besides the data of its endpoint: how the request is sent, not what it asks.
// Each adapter takes one object, its own fields next to these, so a new field changes no caller.
export type ApiOptions = {
    signal?: AbortSignal;
    // The signed-in user's access token, for a request of theirs; `null` or none for a guest. Refreshing it on a 401
    // is the caller's (`fetchAsUser` of the tasks).
    accessToken?: string | null;
};
