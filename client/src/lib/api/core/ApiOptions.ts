// What every adapter of the API takes besides the data of its endpoint: how the request is sent, not what it asks.
// Each adapter takes one object, its own fields next to these, so a new field changes no caller.
export type ApiOptions = {
    signal?: AbortSignal;
};
