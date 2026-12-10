import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { analyticsStore, type AnalyticsSummaryChange } from "~/routes/analytics/_stores/analyticsStore/analyticsStore";

// The key of the summary of the guests: their events, with no `userId`, are counted as one group.
const ANONYMOUS = "anonymous";

// Stores a checked batch of events and adds them to the summary of each user they belong to: a batch may hold the
// events of a guest who signed in midway, and so of two summaries. The latest `at` of each becomes its last activity;
// a late batch of older events moves it back until the next one — accepted, see `requirements/analytics.md`.
export const recordEvents = async (events: AnalyticsEvent[]): Promise<void> => {
    const changes = events.reduce((byUser, { userId, at }) => {
        const userKey = userId ?? ANONYMOUS;
        const change = byUser.get(userKey);
        byUser.set(userKey, {
            userKey,
            count: (change?.count ?? 0) + 1,
            lastAt: Math.max(change?.lastAt ?? at, at),
        });
        return byUser;
    }, new Map<string, AnalyticsSummaryChange>());
    await analyticsStore.add(events, [...changes.values()]);
};
