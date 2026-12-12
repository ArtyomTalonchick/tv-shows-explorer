import type { ActivityEvent } from "@tv-shows-explorer/shared";
import { activityStore, type ActivitySummaryChange } from "~/routes/activity/_stores/activityStore/activityStore";

// Stores a checked batch of events and adds them to the summary of each user they belong to, a guest's marked as
// one: a batch may hold the events of a guest who signed in midway, and so of two summaries, the guest's and the
// user's. The latest `at` of each becomes its last activity; a late batch of older events moves it back until the
// next one — accepted, see `requirements/activity.md`.
export const recordEvents = async (events: ActivityEvent[]): Promise<void> => {
    const changes = events.reduce((byUser, { userId: userKey, guest, at }) => {
        const change = byUser.get(userKey);
        byUser.set(userKey, {
            userKey,
            guest,
            count: (change?.count ?? 0) + 1,
            lastAt: Math.max(change?.lastAt ?? at, at),
        });
        return byUser;
    }, new Map<string, ActivitySummaryChange>());
    await activityStore.add(events, [...changes.values()]);
};
