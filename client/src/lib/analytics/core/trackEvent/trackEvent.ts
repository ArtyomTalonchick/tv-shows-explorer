import { analyticsState } from "../analyticsState";
import { pushToQueue } from "./queue";
import { startSending } from "./startSending/startSending";
import { startTabSession } from "./startTabSession/startTabSession";
import type { TrackedEvent } from "../TrackedEvent";

// Puts an event into the queue with what it carries at this moment: the time, the session of the tab, the user and
// the flags. The first event of the tab's session comes after the start of the session (`onSessionStart`), so a tab
// that tracks nothing starts no session. Never throws: the analytics never breaks the action it reports.
export const trackEvent = (name: string, payload: unknown): void => {
    try {
        const session = startTabSession();
        const event: TrackedEvent = {
            name,
            payload,
            at: Date.now(),
            sessionId: session.id,
            userId: analyticsState.getUserId(),
            flags: analyticsState.getFlags(),
        };
        pushToQueue(event);
        startSending();
    } catch {
        // The event is lost; the app goes on.
    }
};
