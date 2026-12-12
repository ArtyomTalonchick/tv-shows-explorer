import { getActivityConfig } from "../config";
import type { TrackableEvent, TrackedEvent } from "../TrackedEvent";
import { pushToQueue } from "./queue";
import { scheduleSending } from "./scheduleSending/scheduleSending";
import { getSession } from "./getSession";

// The event with the envelope of this moment.
const toTrackedEvent = ({ name, payload }: TrackableEvent, sessionId: string): TrackedEvent => {
    const { getUserId } = getActivityConfig();
    return { name, payload, at: Date.now(), sessionId, userId: getUserId() };
};

// Puts an event into the queue with what it carries at this moment: the time, the session of the tab and the user.
// The first event of the tab's session comes after the event that starts it (`getSessionStartEvent`), so a tab that
// tracks nothing starts no session. Never throws: the activity module never breaks the action it reports; an event
// before the app configures the activity module is lost, and starts no session.
export const trackEvent = (name: string, payload: unknown): void => {
    try {
        const { getSessionStartEvent } = getActivityConfig();
        const session = getSession();
        if (session.isNew) {
            pushToQueue(toTrackedEvent(getSessionStartEvent(), session.id));
        }
        pushToQueue(toTrackedEvent({ name, payload }, session.id));
        scheduleSending();
    } catch {
        // The event is lost; the app goes on.
    }
};
