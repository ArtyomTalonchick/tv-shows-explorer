import { z } from "zod";
import { activityConfig } from "../config/activityConfig";
import { configureActivity } from "../config";
import { eventQueue } from "../trackEvent/queue/eventQueue";
import { sendingState } from "../trackEvent/scheduleSending/sendingState";
import { eventTimeState } from "../trackEvent/eventTimeState";
import { trackEvent } from "../trackEvent/trackEvent";

const SEND_INTERVAL = 5000;

// The events of the app in these tests: an event of another name is refused.
const eventSchema = z.looseObject({ name: z.enum(["sessionStarted", "pageViewed"]) });
const sendEvents = vi.fn<(events: z.output<typeof eventSchema>[]) => Promise<void>>();
const getSessionStartEvent = (): { name: string; payload: unknown } => ({
    name: "sessionStarted",
    payload: { device: "desktop" },
});

const setVisibility = (state: DocumentVisibilityState): void => {
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => state });
    document.dispatchEvent(new Event("visibilitychange"));
};

const sentNames = (): string[] => sendEvents.mock.calls.flatMap(([events]) => events.map(({ name }) => name));

describe("lib/activity", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(1000);
        sessionStorage.clear();
        localStorage.clear();
        sendEvents.mockReset();
        sendEvents.mockResolvedValue(undefined);
        eventQueue.current = [];
        sendingState.scheduled = false;
        sendingState.busy = false;
        eventTimeState.last = 0;
        configureActivity({
            getUserId: () => "user-1",
            getSessionStartEvent,
            contextChangeEvent: "contextChanged",
            maxBatch: 100,
            eventSchema,
            sendEvents,
        });
    });

    afterEach(() => {
        vi.clearAllTimers();
        vi.useRealTimers();
        setVisibility("visible");
    });

    it("loses an event before the app configures it, and starts no session", () => {
        activityConfig.current = null;

        expect(() => trackEvent("pageViewed", { path: "/" })).not.toThrow();
        expect(eventQueue.current).toEqual([]);
        expect(sessionStorage.length).toBe(0);
    });

    it("puts on each event the time, the session of the tab and the user of the moment", () => {
        trackEvent("pageViewed", { path: "/" });

        const [started, viewed] = eventQueue.current;
        expect(viewed).toEqual({
            name: "pageViewed",
            payload: { path: "/" },
            // A millisecond after `sessionStarted`, tracked at the same moment.
            at: 1001,
            sessionId: started?.sessionId,
            userId: "user-1",
            guest: false,
        });
        expect(viewed?.sessionId).toMatch(/^[0-9a-f-]{36}$/);
    });

    it("gives each event of the tab a later time than the one before, when the clock has not moved", () => {
        trackEvent("pageViewed", { path: "/" });
        trackEvent("pageViewed", { path: "/sign-in" });
        vi.setSystemTime(2000);
        trackEvent("pageViewed", { path: "/" });

        expect(eventQueue.current.map(({ at }) => at)).toEqual([1000, 1001, 1002, 2000]);
    });

    it("tracks the start of the session once, before the first event, and keeps it in the tab for a reload", () => {
        trackEvent("pageViewed", { path: "/" });
        trackEvent("pageViewed", { path: "/sign-in" });
        const { sessionId } = eventQueue.current[0]!;

        expect(eventQueue.current.map(({ name }) => name)).toEqual(["sessionStarted", "pageViewed", "pageViewed"]);
        expect(eventQueue.current.every((event) => event.sessionId === sessionId)).toBe(true);
        expect(sessionStorage.getItem("activitySession")).toBe(JSON.stringify(sessionId));
    });

    it("goes on with the session the tab keeps, after a reload, and starts no new one", () => {
        const sessionId = crypto.randomUUID();
        sessionStorage.setItem("activitySession", JSON.stringify(sessionId));

        trackEvent("pageViewed", { path: "/" });

        expect(eventQueue.current.map((event) => [event.name, event.sessionId])).toEqual([["pageViewed", sessionId]]);
    });

    it("names a guest by an id the browser keeps for the next tabs and visits", () => {
        configureActivity({
            getUserId: () => null,
            getSessionStartEvent,
            contextChangeEvent: "contextChanged",
            maxBatch: 100,
            eventSchema,
            sendEvents,
        });
        trackEvent("pageViewed", { path: "/" });
        sessionStorage.clear();
        trackEvent("pageViewed", { path: "/" });

        const guestIds = eventQueue.current.map(({ userId }) => userId);
        expect(new Set(guestIds).size).toBe(1);
        expect(guestIds[0]).toMatch(/^[0-9a-f-]{36}$/);
        expect(eventQueue.current.every(({ guest }) => guest)).toBe(true);
        expect(localStorage.getItem("activityGuest")).toBe(JSON.stringify(guestIds[0]));
    });

    it("never throws, even when reading the user fails", () => {
        configureActivity({
            getUserId: () => {
                throw new Error("broken");
            },
            getSessionStartEvent,
            contextChangeEvent: "contextChanged",
            maxBatch: 100,
            eventSchema,
            sendEvents,
        });

        expect(() => trackEvent("pageViewed", { path: "/" })).not.toThrow();
    });

    it("sends a batch every few seconds, and nothing before", async () => {
        trackEvent("pageViewed", { path: "/" });

        await vi.advanceTimersByTimeAsync(SEND_INTERVAL - 1);
        expect(sendEvents).not.toHaveBeenCalled();

        await vi.advanceTimersByTimeAsync(1);
        expect(sentNames()).toEqual(["sessionStarted", "pageViewed"]);
        expect(eventQueue.current).toEqual([]);
    });

    it("sends at most 100 events in a batch", async () => {
        Array.from({ length: 150 }).forEach(() => trackEvent("pageViewed", { path: "/" }));

        await vi.advanceTimersByTimeAsync(SEND_INTERVAL);

        expect(sendEvents).toHaveBeenCalledOnce();
        expect(sendEvents.mock.calls[0]?.[0]).toHaveLength(100);
        expect(eventQueue.current).toHaveLength(51);
    });

    it("sends the whole queue at once when the tab is hidden", () => {
        Array.from({ length: 150 }).forEach(() => trackEvent("pageViewed", { path: "/" }));

        setVisibility("hidden");

        expect(sendEvents).toHaveBeenCalledTimes(2);
        expect(sentNames()).toHaveLength(151);
        expect(eventQueue.current).toEqual([]);
    });

    it("keeps a batch that failed, at the front, and sends it again", async () => {
        sendEvents.mockRejectedValueOnce(new Error("offline"));
        trackEvent("pageViewed", { path: "/" });

        await vi.advanceTimersByTimeAsync(SEND_INTERVAL);
        trackEvent("pageViewed", { path: "/later" });
        expect(eventQueue.current.map(({ payload }) => payload)).toEqual([
            { device: "desktop" },
            { path: "/" },
            { path: "/later" },
        ]);

        await vi.advanceTimersByTimeAsync(SEND_INTERVAL);
        expect(sendEvents).toHaveBeenCalledTimes(2);
        expect(eventQueue.current).toEqual([]);
    });

    it("drops an event the schema refuses, and sends nothing when none is left", async () => {
        trackEvent("unknown", {});
        await vi.advanceTimersByTimeAsync(SEND_INTERVAL);
        expect(sentNames()).toEqual(["sessionStarted"]);

        trackEvent("unknown", {});
        await vi.advanceTimersByTimeAsync(SEND_INTERVAL);
        expect(sendEvents).toHaveBeenCalledOnce();
        expect(eventQueue.current).toEqual([]);
    });

    it("sends every event when the app sets no schema", async () => {
        const sendAnyEvents = vi.fn<(events: unknown[]) => Promise<void>>().mockResolvedValue();
        configureActivity({
            getUserId: () => null,
            getSessionStartEvent,
            contextChangeEvent: "contextChanged",
            maxBatch: 100,
            sendEvents: sendAnyEvents,
        });
        trackEvent("unknown", {});

        await vi.advanceTimersByTimeAsync(SEND_INTERVAL);

        expect(sendAnyEvents.mock.calls[0]?.[0]).toMatchObject([{ name: "sessionStarted" }, { name: "unknown" }]);
    });

    it("keeps at most 500 events, dropping the oldest", () => {
        Array.from({ length: 600 }).forEach((_, index) => trackEvent("pageViewed", { path: `/${index}` }));

        expect(eventQueue.current).toHaveLength(500);
        expect(eventQueue.current[0]?.payload).toEqual({ path: "/100" });
    });
});
