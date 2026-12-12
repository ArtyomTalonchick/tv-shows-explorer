import { z } from "zod";
import { readStoredValue, storeValue } from "~/lib/localStore";

// Where the browser keeps the id of its guest.
const GUEST_KEY = "activityGuest";

// The id of the browser's guest, the `userId` of the events tracked with no user signed in; on its first event, a new
// one, kept in the browser for the next tabs and visits.
export const getGuestId = (): string => {
    const keptId = readStoredValue(GUEST_KEY, z.uuid().nullable(), null);
    if (keptId !== null) {
        return keptId;
    }
    const id = crypto.randomUUID();
    storeValue(GUEST_KEY, id);
    return id;
};
