import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { analyticsCollections } from "./analyticsCollections";

// How long an event is kept after it was received: a TTL policy of Firestore on `expiresAt` removes it then.
const KEEP_EVENTS_MS = 30 * 24 * 60 * 60 * 1000;

// What one write adds to the summary of one user, named by `userKey` — the user's id, or the key of the anonymous
// group: the number of events it adds, and the time of the latest of them, in ms since the epoch.
export type AnalyticsSummaryChange = {
    userKey: string;
    count: number;
    lastAt: number;
};

// The summary of one user as it is kept, named by `userKey`: the number of all its events, and the time of the latest.
export type AnalyticsSummary = {
    userKey: string;
    count: number;
    lastAt: number;
};

// An event as it came, and the id of its document, by which a page names the event it starts after.
export type StoredAnalyticsEvent = {
    id: string;
    event: AnalyticsEvent;
};

// The fields of a stored event that make the event as it came: every one but `expiresAt`.
const EVENT_FIELDS = ["name", "payload", "at", "sessionId", "userId", "flags"];

// The analytics events and a summary per user, in Firestore wherever the server runs, as the favorites are; reached by
// the tasks of the `/api/analytics` routes: `recordEvents` writes, `listAnalyticsUsers` and `listUserEvents` read.
// The tests mock Firestore. A document per event, `analyticsEvents/{autoId}`: the event as it came, and `expiresAt`; a
// document per user, `analyticsUsers/{userKey}`: `count`, the number of its events, and `lastAt`, its last activity.
export const analyticsStore = {
    // Adds the events and the change of each summary in one write: all of it or nothing. `count` grows by an
    // increment, never by counting the events; `lastAt` is replaced by the change's.
    add: async (events: AnalyticsEvent[], changes: AnalyticsSummaryChange[]): Promise<void> => {
        const collections = analyticsCollections();
        const batch = collections.firestore.batch();
        const expiresAt = Timestamp.fromMillis(Date.now() + KEEP_EVENTS_MS);
        events.forEach((event) => {
            batch.set(collections.events.doc(), { ...event, expiresAt });
        });
        changes.forEach(({ userKey, count, lastAt }) => {
            batch.set(collections.users.doc(userKey), { count: FieldValue.increment(count), lastAt }, { merge: true });
        });
        await batch.commit();
    },
    // Every summary, the anonymous group among them, the newest activity first.
    listSummaries: async (): Promise<AnalyticsSummary[]> => {
        const snapshot = await analyticsCollections().users.orderBy("lastAt", "desc").get();
        return snapshot.docs.map((doc) => {
            const { count, lastAt } = doc.data() as Omit<AnalyticsSummary, "userKey">;
            return { userKey: doc.id, count, lastAt };
        });
    },
    // At most `limit` events of one user, or of the guests for a `null` id, the newest first, starting after the event
    // `before` names; none when that event is no longer kept. Needs the composite index of `analyticsEvents` on
    // `userId` and `at` descending (`requirements/analytics.md`).
    listEvents: async (
        userId: string | null,
        before: string | null,
        limit: number,
    ): Promise<StoredAnalyticsEvent[]> => {
        const { events } = analyticsCollections();
        const ordered = events
            .where("userId", "==", userId)
            .orderBy("at", "desc")
            .select(...EVENT_FIELDS);
        const start = before === null ? null : await events.doc(before).get();
        if (start?.exists === false) {
            return [];
        }
        const snapshot = await (start === null ? ordered : ordered.startAfter(start)).limit(limit).get();
        return snapshot.docs.map((doc) => ({ id: doc.id, event: doc.data() as AnalyticsEvent }));
    },
};
