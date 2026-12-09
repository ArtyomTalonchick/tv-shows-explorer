import { analyticsState, type AnalyticsState } from "./analyticsState";

type ConfigureAnalyticsParams = Pick<
    AnalyticsState,
    "getUserId" | "getFlags" | "sendEvents" | "onSessionStart" | "maxBatch"
>;

// Tells the analytics how to read the user and the flags of the moment, how to send a batch and how many events it
// holds, and how to track the start of a session. Called once on start, before the first event; the module knows no
// event and no request of its own.
export const configureAnalytics = ({
    getUserId,
    getFlags,
    sendEvents,
    onSessionStart,
    maxBatch,
}: ConfigureAnalyticsParams): void => {
    analyticsState.getUserId = getUserId;
    analyticsState.getFlags = getFlags;
    analyticsState.sendEvents = sendEvents;
    analyticsState.onSessionStart = onSessionStart;
    analyticsState.maxBatch = maxBatch;
};
