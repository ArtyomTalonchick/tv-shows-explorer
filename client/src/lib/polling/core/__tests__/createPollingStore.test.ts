import { createPollingStore } from "../createPollingStore";

const INITIAL = { color: "red" };
const INTERVAL = 3000;

const answer = (color: string) => vi.fn().mockResolvedValue({ color });

// Lets the answers of the requests in progress come.
const settle = async (): Promise<void> => {
    await vi.advanceTimersByTimeAsync(0);
};

// When the store polls is told by `pollWhileVisible`; here the tab stays visible.
describe("createPollingStore", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("reads the initial value and asks nothing until someone subscribes", () => {
        const load = answer("blue");
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });

        expect(store.getSnapshot()).toBe(INITIAL);
        expect(load).not.toHaveBeenCalled();
    });

    it("asks on the first subscriber and tells of the new value", async () => {
        const load = answer("blue");
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });
        const onChange = vi.fn();

        store.subscribe(onChange);
        await settle();

        expect(load).toHaveBeenCalledOnce();
        expect(store.getSnapshot()).toEqual({ color: "blue" });
        expect(onChange).toHaveBeenCalledOnce();
    });

    it("polls once for every subscriber together", async () => {
        const load = answer("blue");
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });
        store.subscribe(vi.fn());
        store.subscribe(vi.fn());

        await vi.advanceTimersByTimeAsync(INTERVAL);

        expect(load).toHaveBeenCalledTimes(2);
    });

    it("stops when the last subscriber leaves", async () => {
        const load = answer("blue");
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });
        const unsubscribeFirst = store.subscribe(vi.fn());
        const unsubscribeSecond = store.subscribe(vi.fn());

        unsubscribeFirst();
        await vi.advanceTimersByTimeAsync(INTERVAL);
        expect(load).toHaveBeenCalledTimes(2);

        unsubscribeSecond();
        await vi.advanceTimersByTimeAsync(INTERVAL * 3);
        expect(load).toHaveBeenCalledTimes(2);
    });

    it("keeps the last value when a request fails, and asks again later", async () => {
        const load = vi.fn().mockResolvedValueOnce({ color: "blue" }).mockRejectedValueOnce(new Error("offline"));
        load.mockResolvedValue({ color: "green" });
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });
        store.subscribe(vi.fn());
        await settle();

        await vi.advanceTimersByTimeAsync(INTERVAL);
        expect(load).toHaveBeenCalledTimes(2);
        expect(store.getSnapshot()).toEqual({ color: "blue" });

        await vi.advanceTimersByTimeAsync(INTERVAL);
        expect(store.getSnapshot()).toEqual({ color: "green" });
    });

    it("keeps the same object and tells no one when the answer is equal", async () => {
        const load = answer("red");
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });
        const onChange = vi.fn();
        store.subscribe(onChange);
        await settle();
        await vi.advanceTimersByTimeAsync(INTERVAL);

        expect(load).toHaveBeenCalledTimes(2);
        expect(store.getSnapshot()).toBe(INITIAL);
        expect(onChange).not.toHaveBeenCalled();
    });

    it("asks at once on a refresh, with no subscriber too, and tells of the new value", async () => {
        const load = answer("blue");
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });

        await store.refresh();

        expect(load).toHaveBeenCalledOnce();
        expect(store.getSnapshot()).toEqual({ color: "blue" });
    });

    it("resolves a refresh whose request fails, keeping the last value", async () => {
        const load = vi.fn().mockRejectedValue(new Error("offline"));
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });

        await expect(store.refresh()).resolves.toBeUndefined();
        expect(store.getSnapshot()).toBe(INITIAL);
    });

    it("asks for the first answer when ready is called with no request yet, and resolves when it is read", async () => {
        const load = answer("blue");
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });

        await store.ready();

        expect(load).toHaveBeenCalledOnce();
        expect(store.getSnapshot()).toEqual({ color: "blue" });
    });

    it("waits for the first request on its way rather than asking again", async () => {
        const load = answer("blue");
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });
        store.subscribe(vi.fn());

        await store.ready();
        await store.ready();

        expect(load).toHaveBeenCalledOnce();
        expect(store.getSnapshot()).toEqual({ color: "blue" });
    });

    it("resolves ready when the first request fails, keeping the initial value", async () => {
        const load = vi.fn().mockRejectedValue(new Error("offline"));
        const store = createPollingStore({ load, interval: INTERVAL, initial: INITIAL });

        await expect(store.ready()).resolves.toBeUndefined();
        expect(store.getSnapshot()).toBe(INITIAL);
    });
});
