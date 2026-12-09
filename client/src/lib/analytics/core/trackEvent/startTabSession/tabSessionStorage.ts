import { readTabValue, storeTabValue } from "~/lib/tabStore";
import { tabSessionSchema, type TabSession } from "../../tabSessionSchema";

// Where the tab keeps its session.
const TAB_SESSION_KEY = "analyticsSession";

// The session the tab keeps, or a new one, not started yet, when it keeps none.
export const readTabSession = (): TabSession => {
    return readTabValue(TAB_SESSION_KEY, tabSessionSchema, { id: crypto.randomUUID(), started: false });
};

// Keeps the session in the tab, for a reload.
export const storeTabSession = (session: TabSession): void => {
    storeTabValue(TAB_SESSION_KEY, session);
};
