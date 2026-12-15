import { requestLatest } from "../requestLatest";

// A store of one request and its status, as the stores of the activity page keep them.
const createHolder = () => {
    const holder = {
        request: null as AbortController | null,
        statuses: [] as string[],
        kept: [] as string[],
    };
    const params = {
        getRequest: () => holder.request,
        setRequest: (request: AbortController | null) => {
            holder.request = request;
        },
        setStatus: (status: "loading" | "failed") => {
            holder.statuses.push(status);
        },
        keep: (answer: string) => {
            holder.kept.push(answer);
        },
    };
    return { holder, params };
};

describe("requestLatest", () => {
    it("is loading while the request runs, then keeps the answer and forgets the request", async () => {
        const { holder, params } = createHolder();

        await requestLatest({ ...params, send: async () => "answer" });

        expect(holder.statuses).toEqual(["loading"]);
        expect(holder.kept).toEqual(["answer"]);
        expect(holder.request).toBeNull();
    });

    it("is failed when the request fails", async () => {
        const { holder, params } = createHolder();

        await requestLatest({ ...params, send: async () => Promise.reject(new Error("offline")) });

        expect(holder.statuses).toEqual(["loading", "failed"]);
        expect(holder.kept).toEqual([]);
        expect(holder.request).toBeNull();
    });

    it("cancels the request on its way, and its late answer changes nothing", async () => {
        const { holder, params } = createHolder();
        let answerFirst: (answer: string) => void = () => {};
        const signals: AbortSignal[] = [];
        const first = requestLatest({
            ...params,
            send: (signal) => {
                signals.push(signal);
                return new Promise((resolve) => {
                    answerFirst = resolve;
                });
            },
        });

        await requestLatest({ ...params, send: async () => "second" });
        answerFirst("first");
        await first;

        expect(signals[0]?.aborted).toBe(true);
        expect(holder.kept).toEqual(["second"]);
        expect(holder.request).toBeNull();
    });
});
