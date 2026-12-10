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

// The analytics events and a summary per user, in Firestore wherever the server runs, as the favorites are; reached by
// the tasks of the `/api/analytics` routes: `recordEvents` writes, `listAnalyticsUsers` reads. The tests mock
// Firestore. A document per event, `analyticsEvents/{autoId}`: the event as it came, and `expiresAt`; a document per
// user, `analyticsUsers/{userKey}`: `count`, the number of its events, and `lastAt`, its last activity.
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
};
