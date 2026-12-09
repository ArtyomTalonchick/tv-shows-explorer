import { analyticsState } from "../analyticsState";
import { configureAnalytics } from "../configureAnalytics";
import type { TrackedEvent } from "../TrackedEvent";
import { trackEvent } from "../trackEvent/trackEvent";

const SEND_INTERVAL = 5000;

const sendEvents = vi.fn<(events: TrackedEvent[]) => Promise<void>>();
const onSessionStart = vi.fn(() => trackEvent("sessionStarted", { device: "desktop" }));

const setVisibility = (state: DocumentVisibilityState): void => {
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => state });
    document.dispatchEvent(new Event("visibilitychange"));
};

const sentNames = (): string[] => sendEvents.mock.calls.flatMap(([events]) => events.map(({ name }) => name));

describe("lib/analytics", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(1000);
        sessionStorage.clear();
        sendEvents.mockReset();
        sendEvents.mockResolvedValue(undefined);
        onSessionStart.mockClear();
        analyticsState.queue = [];
        analyticsState.session = null;
        analyticsState.sending = false;
        analyticsState.sendingStarted = false;
        configureAnalytics({
            getUserId: () => "user-1",
            getFlags: () => ({ newSearch: true }),
            sendEvents,
            onSessionStart,
            maxBatch: 100,
        });
    });

    afterEach(() => {
        vi.clearAllTimers();
        vi.useRealTimers();
        setVisibility("visible");
    });

    it("puts on each event the time, the session of the tab, the user and the flags of the moment", () => {
        trackEvent("pageViewed", { path: "/" });

        const [started, viewed] = analyticsState.queue;
        expect(viewed).toEqual({
            name: "pageViewed",
            payload: { path: "/" },
            at: 1000,
            sessionId: started?.sessionId,
            userId: "user-1",
            flags: { newSearch: true },
        });
        expect(viewed?.sessionId).toMatch(/^[0-9a-f-]{36}$/);
    });

    it("tracks the start of the session once, before the first event, and keeps it over a reload", () => {
        trackEvent("pageViewed", { path: "/" });
        trackEvent("pageViewed", { path: "/sign-in" });
        const { sessionId } = analyticsState.queue[0]!;
        analyticsState.session = null;
        trackEvent("pageViewed", { path: "/" });

        expect(onSessionStart).toHaveBeenCalledOnce();
        expect(analyticsState.queue.map(({ name }) => name)).toEqual([
            "sessionStarted",
            "pageViewed",
            "pageViewed",
            "pageViewed",
        ]);
        expect(analyticsState.queue.every((event) => event.sessionId === sessionId)).toBe(true);
    });

    it("never throws, even when reading the user fails", () => {
        configureAnalytics({
            getUserId: () => {
                throw new Error("broken");
            },
            getFlags: () => ({}),
            sendEvents,
            onSessionStart,
            maxBatch: 100,
        });

        expect(() => trackEvent("pageViewed", { path: "/" })).not.toThrow();
    });

    it("sends a batch every few seconds, and nothing before", async () => {
        trackEvent("pageViewed", { path: "/" });

        await vi.advanceTimersByTimeAsync(SEND_INTERVAL - 1);
        expect(sendEvents).not.toHaveBeenCalled();

        await vi.advanceTimersByTimeAsync(1);
        expect(sentNames()).toEqual(["sessionStarted", "pageViewed"]);
        expect(analyticsState.queue).toEqual([]);
    });

    it("sends at most 100 events in a batch", async () => {
        Array.from({ length: 150 }).forEach(() => trackEvent("pageViewed", { path: "/" }));

        await vi.advanceTimersByTimeAsync(SEND_INTERVAL);

        expect(sendEvents).toHaveBeenCalledOnce();
        expect(sendEvents.mock.calls[0]?.[0]).toHaveLength(100);
        expect(analyticsState.queue).toHaveLength(51);
    });

    it("sends the whole queue at once when the tab is hidden", () => {
        Array.from({ length: 150 }).forEach(() => trackEvent("pageViewed", { path: "/" }));

        setVisibility("hidden");

        expect(sendEvents).toHaveBeenCalledTimes(2);
        expect(sentNames()).toHaveLength(151);
        expect(analyticsState.queue).toEqual([]);
    });

    it("keeps a batch that failed, at the front, and sends it again", async () => {
        sendEvents.mockRejectedValueOnce(new Error("offline"));
        trackEvent("pageViewed", { path: "/" });

        await vi.advanceTimersByTimeAsync(SEND_INTERVAL);
        trackEvent("pageViewed", { path: "/later" });
        expect(analyticsState.queue.map(({ payload }) => payload)).toEqual([
            { device: "desktop" },
            { path: "/" },
            { path: "/later" },
        ]);

        await vi.advanceTimersByTimeAsync(SEND_INTERVAL);
        expect(sendEvents).toHaveBeenCalledTimes(2);
        expect(analyticsState.queue).toEqual([]);
    });

    it("keeps at most 500 events, dropping the oldest", () => {
        Array.from({ length: 600 }).forEach((_, index) => trackEvent("pageViewed", { path: `/${index}` }));

        expect(analyticsState.queue).toHaveLength(500);
        expect(analyticsState.queue[0]?.payload).toEqual({ path: "/100" });
    });
});
