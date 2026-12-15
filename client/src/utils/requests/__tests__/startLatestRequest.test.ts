import { startLatestRequest } from "../startLatestRequest";

// A store of one request, as the stores of the app keep it.
const createHolder = () => {
    const holder = { request: null as AbortController | null };
    const params = {
        getRequest: () => holder.request,
        setRequest: (request: AbortController) => {
            holder.request = request;
        },
    };
    return { holder, params };
};

describe("startLatestRequest", () => {
    it("keeps the new request in the store, and it is current", () => {
        const { holder, params } = createHolder();

        const { signal, isCurrent } = startLatestRequest(params);

        expect(holder.request?.signal).toBe(signal);
        expect(signal.aborted).toBe(false);
        expect(isCurrent()).toBe(true);
    });

    it("cancels the request on its way, which is no longer current", () => {
        const { params } = createHolder();

        const first = startLatestRequest(params);
        const second = startLatestRequest(params);

        expect(first.signal.aborted).toBe(true);
        expect(first.isCurrent()).toBe(false);
        expect(second.signal.aborted).toBe(false);
        expect(second.isCurrent()).toBe(true);
    });
});
