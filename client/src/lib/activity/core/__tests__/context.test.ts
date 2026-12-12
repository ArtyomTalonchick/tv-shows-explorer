import { configureActivity } from "../config";
import { activityConfig } from "../config/activityConfig";
import { setContext } from "../setContext";
import { eventQueue } from "../trackEvent/queue/eventQueue";
import { sendingState } from "../trackEvent/scheduleSending/sendingState";
import { trackEvent } from "../trackEvent/trackEvent";

const CONTEXT = { path: "/sign-in", flags: { showCard: "poster", signUp: true } };

const queuedNames = (): string[] => eventQueue.current.map(({ name }) => name);

describe("the context of the events", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        sessionStorage.clear();
        eventQueue.current = [];
        sendingState.scheduled = false;
        sendingState.busy = false;
        configureActivity({
            getUserId: () => null,
            getFlags: () => ({}),
            getSessionStartEvent: () => ({ name: "sessionStarted", payload: {} }),
            contextChangeEvent: "contextChanged",
            maxBatch: 100,
            sendEvents: vi.fn<(events: unknown[]) => Promise<void>>().mockResolvedValue(),
            context: CONTEXT,
        });
    });

    afterEach(() => {
        vi.clearAllTimers();
        vi.useRealTimers();
    });

    it("sends nothing when the app hands the first context", () => {
        expect(eventQueue.current).toEqual([]);
        expect(sessionStorage.length).toBe(0);
    });

    it("puts the whole first context before the first event, after the start of the session", () => {
        trackEvent("clicked", {});

        expect(queuedNames()).toEqual(["sessionStarted", "contextChanged", "clicked"]);
        expect(eventQueue.current[1]?.payload).toEqual(CONTEXT);
    });

    it("sends the context once, not before every event", () => {
        trackEvent("clicked", {});
        trackEvent("clicked", {});

        expect(queuedNames()).toEqual(["sessionStarted", "contextChanged", "clicked", "clicked"]);
    });

    it("tracks the whole context set first after the load of the tab, at once", () => {
        setContext({ ...CONTEXT, path: "/" });

        expect(queuedNames()).toEqual(["sessionStarted", "contextChanged"]);
        expect(eventQueue.current[1]?.payload).toEqual({ ...CONTEXT, path: "/" });
    });

    it("tracks only the path when the page changes", () => {
        trackEvent("clicked", {});
        setContext({ ...CONTEXT, path: "/" });

        expect(eventQueue.current.at(-1)?.payload).toEqual({ path: "/" });
    });

    it("tracks only the flag that changed, not the others", () => {
        trackEvent("clicked", {});
        setContext({ ...CONTEXT, flags: { ...CONTEXT.flags, signUp: false } });

        expect(eventQueue.current.at(-1)?.payload).toEqual({ flags: { signUp: false } });
    });

    it("tracks nothing when nothing changed", () => {
        trackEvent("clicked", {});
        setContext({ ...CONTEXT, flags: { ...CONTEXT.flags } });

        expect(queuedNames()).toEqual(["sessionStarted", "contextChanged", "clicked"]);
    });

    it("never throws, and tracks nothing, before the app configures the activity module", () => {
        activityConfig.current = null;

        expect(() => setContext(CONTEXT)).not.toThrow();
        expect(eventQueue.current).toEqual([]);
    });
});
