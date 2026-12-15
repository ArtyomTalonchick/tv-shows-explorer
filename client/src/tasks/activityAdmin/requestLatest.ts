type RequestLatestParams<T> = {
    // The request on its way, kept in a store: the next call cancels it.
    getRequest: () => AbortController | null;
    setRequest: (request: AbortController | null) => void;
    // The status of what is read: `loading` while the request runs, `failed` when it fails.
    setStatus: (status: "loading" | "failed") => void;
    send: (signal: AbortSignal) => Promise<T>;
    // Puts the answer in the store, with the status it ends in.
    keep: (answer: T) => void;
};

// A request of the admin's activity page where the latest call wins: it cancels the request on its way, and an answer
// or a failure of a request no longer current changes nothing.
export const requestLatest = async <T>({
    getRequest,
    setRequest,
    setStatus,
    send,
    keep,
}: RequestLatestParams<T>): Promise<void> => {
    getRequest()?.abort();
    const controller = new AbortController();
    setRequest(controller);
    setStatus("loading");

    const isCurrent = (): boolean => getRequest() === controller;
    try {
        const answer = await send(controller.signal);
        if (!isCurrent()) {
            return;
        }
        keep(answer);
        setRequest(null);
    } catch {
        if (!isCurrent()) {
            return;
        }
        setStatus("failed");
        setRequest(null);
    }
};
