import { configureActivity } from "../config";
import { activityConfig } from "../config/activityConfig";
import { activityContextState } from "../context/activityContextState";
import { setContext } from "../setContext";
import { eventQueue } from "../trackEvent/queue/eventQueue";
import { sendingState } from "../trackEvent/scheduleSending/sendingState";
import { eventTimeState } from "../trackEvent/eventTimeState";

const CONTEXT = { path: "/sign-in", flags: { showCard: "poster", signUp: true } };

const queuedNames = (): string[] => eventQueue.current.map(({ name }) => name);

describe("the context of the events", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        sessionStorage.clear();
        eventQueue.current = [];
        sendingState.scheduled = false;
        sendingState.busy = false;
        eventTimeState.last = 0;
        activityContextState.sent = null;
        configureActivity({
            getUserId: () => null,
            getSessionStartEvent: () => ({ name: "sessionStarted", payload: {} }),
            contextChangeEvent: "contextChanged",
            maxBatch: 100,
            sendEvents: vi.fn<(events: unknown[]) => Promise<void>>().mockResolvedValue(),
        });
    });

    afterEach(() => {
        vi.clearAllTimers();
        vi.useRealTimers();
    });

    it("tracks the whole context set first after the load of the tab, after the start of the session", () => {
        setContext(CONTEXT);

        expect(queuedNames()).toEqual(["sessionStarted", "contextChanged"]);
        expect(eventQueue.current[1]?.payload).toEqual(CONTEXT);
    });

    it("tracks only the path when the page changes", () => {
        setContext(CONTEXT);
        setContext({ ...CONTEXT, path: "/" });

        expect(eventQueue.current.at(-1)?.payload).toEqual({ path: "/" });
    });

    it("tracks only the flag that changed, not the others", () => {
        setContext(CONTEXT);
        setContext({ ...CONTEXT, flags: { ...CONTEXT.flags, signUp: false } });

        expect(eventQueue.current.at(-1)?.payload).toEqual({ flags: { signUp: false } });
    });

    it("compares an object of the context by its own values, at any depth", () => {
        const context = { section: { list: { sort: "name", page: 1 }, view: "grid" } };
        setContext(context);
        setContext({ section: { list: { sort: "name", page: 2 }, view: "grid" } });

        expect(eventQueue.current.at(-1)?.payload).toEqual({ section: { list: { page: 2 } } });
    });

    it("tracks nothing when nothing changed", () => {
        setContext(CONTEXT);
        setContext({ ...CONTEXT, flags: { ...CONTEXT.flags } });

        expect(queuedNames()).toEqual(["sessionStarted", "contextChanged"]);
    });

    it("never throws, and tracks nothing, before the app configures the activity module", () => {
        activityConfig.current = null;

        expect(() => setContext(CONTEXT)).not.toThrow();
        expect(eventQueue.current).toEqual([]);
    });
});
