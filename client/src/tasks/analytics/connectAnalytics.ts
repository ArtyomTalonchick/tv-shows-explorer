import { analyticsEventSchema, MAX_ANALYTICS_BATCH } from "@tv-shows-explorer/shared";
import { configureAnalytics } from "~/lib/analytics";
import { postAnalyticsEvents } from "~/lib/api";
import { getFeatureFlags } from "~/lib/featureFlags";
import { getUser } from "~/stores/sessionStore";
import { getSessionStartedEvent } from "./getSessionStartedEvent";

// Connects `lib/analytics` to the app: each event carries the signed-in user and the flags of its moment, a tab's
// session starts with `sessionStarted`, and the batches of the events of the registry go to the server. Called once on
// start, before the first event (`main.tsx`).
export const connectAnalytics = (): void => {
    configureAnalytics({
        getUserId: () => getUser()?.id ?? null,
        getFlags: getFeatureFlags,
        getSessionStartEvent: getSessionStartedEvent,
        maxBatch: MAX_ANALYTICS_BATCH,
        eventSchema: analyticsEventSchema,
        sendEvents: (events) => postAnalyticsEvents({ events }),
    });
};
