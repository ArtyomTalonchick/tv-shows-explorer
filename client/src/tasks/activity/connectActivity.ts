import { activityEventSchema, MAX_ACTIVITY_BATCH } from "@tv-shows-explorer/shared";
import { configureActivity, listenToClicks } from "~/lib/activity";
import { postActivityEvents } from "~/lib/api";
import { getFeatureFlags } from "~/lib/featureFlags";
import { getUser } from "~/stores/sessionStore";
import { getSessionStartedEvent } from "./getSessionStartedEvent";

// Connects `lib/activity` to the app: each event carries the signed-in user and the flags of its moment, a tab's
// session starts with `sessionStarted`, the clicks of the marked controls are reported, and the batches of the events
// of the registry go to the server. Called once on start, before the first event (`main.tsx`).
export const connectActivity = (): void => {
    configureActivity({
        getUserId: () => getUser()?.id ?? null,
        getFlags: getFeatureFlags,
        getSessionStartEvent: getSessionStartedEvent,
        maxBatch: MAX_ACTIVITY_BATCH,
        eventSchema: activityEventSchema,
        sendEvents: (events) => postActivityEvents({ events }),
    });
    listenToClicks();
};
