type StartLatestRequestParams = {
    // The request on its way, kept in a store: the next call cancels it.
    getRequest: () => AbortController | null;
    // Keeps the new request in the store; a write may mark the loading with it.
    setRequest: (request: AbortController) => void;
};

type LatestRequest = {
    // The signal of the new request, for the adapter.
    signal: AbortSignal;
    // Whether this request is still the latest: an answer or a failure of a request no longer current changes nothing.
    isCurrent: () => boolean;
};

// Starts a request where the latest call wins: it cancels the request on its way and keeps the new one in the store.
export const startLatestRequest = ({ getRequest, setRequest }: StartLatestRequestParams): LatestRequest => {
    getRequest()?.abort();
    const controller = new AbortController();
    setRequest(controller);

    return {
        signal: controller.signal,
        isCurrent: () => getRequest() === controller,
    };
};
