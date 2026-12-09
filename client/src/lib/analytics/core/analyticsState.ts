import type { TabSession } from "./tabSessionSchema";
import type { TrackedEvent } from "./TrackedEvent";

// The whole state of the analytics: what the app hands it (`configureAnalytics`), the events on their way to the
// server, and the session of the tab.
export type AnalyticsState = {
    // The id of the signed-in user at the moment of the event; `null` for a guest.
    getUserId: () => string | null;
    // The value of every feature flag at the moment of the event.
    getFlags: () => Record<string, unknown>;
    // Sends a batch of events; rejects when it failed, and the batch is sent again with the next one.
    sendEvents: (events: TrackedEvent[]) => Promise<void>;
    // Tracks the start of the tab's session: called once per session, before its first event.
    onSessionStart: () => void;
    // The most events one batch holds.
    maxBatch: number;
    // The events not sent yet, the oldest first.
    queue: TrackedEvent[];
    // A batch of the interval is on its way: the next one waits for it.
    sending: boolean;
    // The timer and the listener of the sending are set by the first event.
    sendingStarted: boolean;
    // `null` until the first event.
    session: TabSession | null;
};

const globalStore = globalThis as typeof globalThis & { analyticsState?: AnalyticsState };

// The state of the analytics (`AnalyticsState`); until it is configured, a guest with no flags whose events wait in
// the queue. It lives on `globalThis`, so the app keeps one state however its modules are loaded.
globalStore.analyticsState ??= {
    getUserId: () => null,
    getFlags: () => ({}),
    sendEvents: async () => {
        throw new Error("The analytics is not configured");
    },
    onSessionStart: () => {},
    maxBatch: 1,
    queue: [],
    sending: false,
    sendingStarted: false,
    session: null,
};
export const analyticsState = globalStore.analyticsState;
