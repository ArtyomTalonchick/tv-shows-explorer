import { z } from "zod";
import { readTabValue, storeTabValue } from "~/lib/tabStore";

// Where the tab keeps the id of its session.
const SESSION_KEY = "analyticsSession";

// The session of the tab: it lasts while the tab is open, a reload included.
type Session = {
    id: string;
    // The session starts with this event: its start is tracked before it.
    isNew: boolean;
};

// The session of the tab; on the tab's first event, a new one, kept in the tab for a reload.
export const getSession = (): Session => {
    const keptId = readTabValue(SESSION_KEY, z.uuid().nullable(), null);
    if (keptId !== null) {
        return { id: keptId, isNew: false };
    }
    const id = crypto.randomUUID();
    storeTabValue(SESSION_KEY, id);
    return { id, isNew: true };
};
