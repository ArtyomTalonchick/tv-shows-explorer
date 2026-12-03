import { pollWhileVisible } from "../pollWhileVisible";

const INTERVAL = 3000;

const setVisibility = (visibility: DocumentVisibilityState): void => {
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => visibility });
};

const changeVisibility = (visibility: DocumentVisibilityState): void => {
    setVisibility(visibility);
    document.dispatchEvent(new Event("visibilitychange"));
};

describe("pollWhileVisible", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        setVisibility("visible");
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("polls at once, then every interval", () => {
        const poll = vi.fn();
        pollWhileVisible(poll, INTERVAL);
        expect(poll).toHaveBeenCalledTimes(1);

        vi.advanceTimersByTime(INTERVAL - 1);
        expect(poll).toHaveBeenCalledTimes(1);

        vi.advanceTimersByTime(1);
        expect(poll).toHaveBeenCalledTimes(2);
    });

    it("polls nothing while the tab is hidden, and polls at once when it is shown", () => {
        setVisibility("hidden");
        const poll = vi.fn();
        pollWhileVisible(poll, INTERVAL);
        vi.advanceTimersByTime(INTERVAL * 3);
        expect(poll).not.toHaveBeenCalled();

        changeVisibility("visible");

        expect(poll).toHaveBeenCalledOnce();
    });

    it("stops when the tab is hidden", () => {
        const poll = vi.fn();
        pollWhileVisible(poll, INTERVAL);

        changeVisibility("hidden");
        vi.advanceTimersByTime(INTERVAL * 3);

        expect(poll).toHaveBeenCalledOnce();
    });

    it("stops when told, and a tab shown afterwards is not polled", () => {
        const poll = vi.fn();
        const stop = pollWhileVisible(poll, INTERVAL);

        stop();
        vi.advanceTimersByTime(INTERVAL * 3);
        changeVisibility("hidden");
        changeVisibility("visible");

        expect(poll).toHaveBeenCalledOnce();
    });
});
