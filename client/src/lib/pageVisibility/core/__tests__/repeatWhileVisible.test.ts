import { repeatWhileVisible } from "../repeatWhileVisible";

const INTERVAL = 3000;

const setVisibility = (visibility: DocumentVisibilityState): void => {
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => visibility });
};

const changeVisibility = (visibility: DocumentVisibilityState): void => {
    setVisibility(visibility);
    document.dispatchEvent(new Event("visibilitychange"));
};

describe("repeatWhileVisible", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        setVisibility("visible");
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("runs at once, then every interval", () => {
        const run = vi.fn();
        repeatWhileVisible(run, INTERVAL);
        expect(run).toHaveBeenCalledTimes(1);

        vi.advanceTimersByTime(INTERVAL - 1);
        expect(run).toHaveBeenCalledTimes(1);

        vi.advanceTimersByTime(1);
        expect(run).toHaveBeenCalledTimes(2);
    });

    it("runs nothing while the page is hidden, and runs at once when it is shown", () => {
        setVisibility("hidden");
        const run = vi.fn();
        repeatWhileVisible(run, INTERVAL);
        vi.advanceTimersByTime(INTERVAL * 3);
        expect(run).not.toHaveBeenCalled();

        changeVisibility("visible");

        expect(run).toHaveBeenCalledOnce();
    });

    it("stops when the page is hidden", () => {
        const run = vi.fn();
        repeatWhileVisible(run, INTERVAL);

        changeVisibility("hidden");
        vi.advanceTimersByTime(INTERVAL * 3);

        expect(run).toHaveBeenCalledOnce();
    });

    it("stops when told, and a page shown afterwards runs nothing", () => {
        const run = vi.fn();
        const stop = repeatWhileVisible(run, INTERVAL);

        stop();
        vi.advanceTimersByTime(INTERVAL * 3);
        changeVisibility("hidden");
        changeVisibility("visible");

        expect(run).toHaveBeenCalledOnce();
    });

    it("keeps a failed run to itself and runs again at the next interval", async () => {
        const run = vi.fn<() => Promise<void>>().mockRejectedValue(new Error("offline"));

        repeatWhileVisible(run, INTERVAL);
        await vi.advanceTimersByTimeAsync(INTERVAL);

        expect(run).toHaveBeenCalledTimes(2);
    });
});
