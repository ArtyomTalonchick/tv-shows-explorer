import { getActivityConfig } from "../config";
import type { TrackableEvent } from "../TrackedEvent";
import { pushToQueue } from "./queue";
import { scheduleSending } from "./scheduleSending/scheduleSending";
import { eventTimeState } from "./eventTimeState";
import { getGuestId } from "./getGuestId";
import { getSession } from "./getSession";

// Puts the event into the queue with the envelope of this moment. Its time is later than the time of the tab's last
// event, by 1 ms when the clock has not moved since, so the events of a tab read back in the order they were tracked.
// With no user signed in, the event belongs to the browser's guest.
const queueEvent = ({ name, payload }: TrackableEvent, sessionId: string): void => {
    const { getUserId } = getActivityConfig();
    const at = Math.max(Date.now(), eventTimeState.last + 1);
    eventTimeState.last = at;
    const signedInId = getUserId();
    const guest = signedInId === null;
    pushToQueue({ name, payload, at, sessionId, userId: signedInId ?? getGuestId(), guest });
};

// Puts an event into the queue with what it carries at this moment: the time, the session of the tab and the user,
// or the guest.
// The first event of the tab's session comes after the event that starts it (`getSessionStartEvent`), so a tab that
// tracks nothing starts no session. Never throws: the activity module never breaks the action it reports; an event
// before the app configures the activity module is lost, and starts no session.
export const trackEvent = (name: string, payload: unknown): void => {
    try {
        const { getSessionStartEvent } = getActivityConfig();
        const session = getSession();
        if (session.isNew) {
            queueEvent(getSessionStartEvent(), session.id);
        }
        queueEvent({ name, payload }, session.id);
        scheduleSending();
    } catch {
        // The event is lost; the app goes on.
    }
};
