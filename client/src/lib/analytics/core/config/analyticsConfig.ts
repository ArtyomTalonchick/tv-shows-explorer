import type { z } from "zod";
import type { TrackableEvent } from "../TrackedEvent";

// What the app hands the analytics on start (`configureAnalytics`): how it reads the user and the flags of the moment,
// which event starts a session, what an event of the app is, and how it sends a batch and how many events it holds.
export type AnalyticsConfig = {
    // The id of the signed-in user at the moment of the event; `null` for a guest.
    getUserId: () => string | null;
    // The value of every feature flag at the moment of the event.
    getFlags: () => Record<string, unknown>;
    // The event that starts the tab's session: tracked once per session, before its first event.
    getSessionStartEvent: () => TrackableEvent;
    // The schema of an event of the app, `null` when the app sets none: an event it refuses is never sent.
    eventSchema: z.ZodType | null;
    // Sends a batch of events, as the schema reads them; rejects when it failed, and the batch is sent again with the
    // next one. A method, so a function that takes the events of the schema's type fits: the analytics hands it only
    // the events the schema read.
    sendEvents(events: unknown[]): Promise<void>;
    // The most events one batch holds.
    maxBatch: number;
};

const globalStore = globalThis as typeof globalThis & {
    analyticsConfig?: { current: AnalyticsConfig | null };
};

// What the app handed the analytics (`AnalyticsConfig`); `null` until it does. It lives on `globalThis`, so the app
// keeps one however its modules are loaded.
globalStore.analyticsConfig ??= { current: null };
export const analyticsConfig = globalStore.analyticsConfig;
