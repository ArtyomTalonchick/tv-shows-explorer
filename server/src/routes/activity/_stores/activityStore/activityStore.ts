import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { activityCollections } from "./activityCollections";

// How long an event is kept after it was received: a TTL policy of Firestore on `expiresAt` removes it then.
const KEEP_EVENTS_MS = 30 * 24 * 60 * 60 * 1000;

// What one write adds to the summary of one user, named by `userKey` — the id of a user or of a guest: whether it is
// a guest, the number of events it adds, and the time of the latest of them, in ms since the epoch.
export type ActivitySummaryChange = {
    userKey: string;
    guest: boolean;
    count: number;
    lastAt: number;
};

// The summary of one user as it is kept, named by `userKey`: whether it is a guest, the number of all its events, and
// the time of the latest.
export type ActivitySummary = {
    userKey: string;
    guest: boolean;
    count: number;
    lastAt: number;
};

// A summary as its document holds it: one kept before the guests were marked (#130) has no `guest`.
type KeptSummary = Omit<ActivitySummary, "userKey" | "guest"> & { guest?: boolean };

// An event as it came, and the id of its document, by which a page names the event it starts after.
export type StoredActivityEvent = {
    id: string;
    event: ActivityEvent;
};

// The fields of a stored event that make the event as it came: every one but `expiresAt`.
const EVENT_FIELDS = ["name", "payload", "at", "sessionId", "userId", "guest"];

// The activity events and a summary per user, in Firestore wherever the server runs, as the favorites are; reached by
// the tasks of the `/api/activity` routes: `recordEvents` writes, `listActivityUsers` and `listUserEvents` read.
// The tests mock Firestore. A document per event, `activityEvents/{autoId}`: the event as it came, and `expiresAt`; a
// document per user, `activityUsers/{userKey}`: `guest`, whether it is a guest, `count`, the number of its events, and
// `lastAt`, its last activity.
export const activityStore = {
    // Adds the events and the change of each summary in one write: all of it or nothing. `count` grows by an
    // increment, never by counting the events; `guest` and `lastAt` are replaced by the change's.
    add: async (events: ActivityEvent[], changes: ActivitySummaryChange[]): Promise<void> => {
        const collections = activityCollections();
        const batch = collections.firestore.batch();
        const expiresAt = Timestamp.fromMillis(Date.now() + KEEP_EVENTS_MS);
        events.forEach((event) => {
            batch.set(collections.events.doc(), { ...event, expiresAt });
        });
        changes.forEach(({ userKey, guest, count, lastAt }) => {
            const summary = { guest, count: FieldValue.increment(count), lastAt };
            batch.set(collections.users.doc(userKey), summary, { merge: true });
        });
        await batch.commit();
    },
    // Every summary, the guests' among them, the newest activity first; one with no `guest` is no guest's.
    listSummaries: async (): Promise<ActivitySummary[]> => {
        const snapshot = await activityCollections().users.orderBy("lastAt", "desc").get();
        return snapshot.docs.map((doc) => {
            const { guest = false, count, lastAt } = doc.data() as KeptSummary;
            return { userKey: doc.id, guest, count, lastAt };
        });
    },
    // At most `limit` events of one user or guest, the newest first, starting after the event `before` names; none
    // when that event is no longer kept. Needs the composite index of `activityEvents` on `userId` and `at`
    // descending (`requirements/activity.md`).
    listEvents: async (userId: string, before: string | null, limit: number): Promise<StoredActivityEvent[]> => {
        const { events } = activityCollections();
        const ordered = events
            .where("userId", "==", userId)
            .orderBy("at", "desc")
            .select(...EVENT_FIELDS);
        const start = before === null ? null : await events.doc(before).get();
        if (start?.exists === false) {
            return [];
        }
        const snapshot = await (start === null ? ordered : ordered.startAfter(start)).limit(limit).get();
        return snapshot.docs.map((doc) => ({ id: doc.id, event: doc.data() as ActivityEvent }));
    },
};
