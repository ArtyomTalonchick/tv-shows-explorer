import { analyticsState } from "../../analyticsState";
import type { TabSession } from "../../tabSessionSchema";
import { readTabSession, storeTabSession } from "./tabSessionStorage";

// The session of the tab; on its first event, marked started before its start is tracked (`onSessionStart`), which is
// an event too, so it comes first.
export const startTabSession = (): TabSession => {
    const session = analyticsState.session ?? readTabSession();
    if (session.started) {
        analyticsState.session = session;
        return session;
    }
    const started = { ...session, started: true };
    analyticsState.session = started;
    storeTabSession(started);
    analyticsState.onSessionStart();
    return started;
};
