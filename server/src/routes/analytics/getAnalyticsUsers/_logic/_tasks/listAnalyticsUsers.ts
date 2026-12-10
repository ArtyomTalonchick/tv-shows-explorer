import type { AnalyticsUsers } from "@tv-shows-explorer/shared";
import { usersStore } from "~/routes/_stores/usersStore/usersStore";
import { analyticsStore, type AnalyticsSummary } from "~/routes/analytics/_stores/analyticsStore/analyticsStore";
import { ANONYMOUS } from "~/routes/analytics/constants";

// One user of the answer: the summary with the account's email and the time it was made.
type AnalyticsUser = AnalyticsUsers["users"][number];

// The summary of a user with its account; null when the id has no account — a forged one that the events named.
const withAccount = async ({ userKey, count, lastAt }: AnalyticsSummary): Promise<AnalyticsUser | null> => {
    const user = await usersStore.get(userKey);
    if (user === null) {
        return null;
    }
    return { id: user.id, email: user.email, createdAt: user.createdAt, count, lastAt };
};

// The users with analytics, newest activity first, each with its email and the time its account was made, and the
// guests apart as one group. A summary whose user has no account is left out: accepted, see
// `requirements/analytics.md`.
export const listAnalyticsUsers = async (): Promise<AnalyticsUsers> => {
    const summaries = await analyticsStore.listSummaries();
    const anonymous = summaries.find(({ userKey }) => userKey === ANONYMOUS);
    const users = await Promise.all(summaries.filter(({ userKey }) => userKey !== ANONYMOUS).map(withAccount));
    return {
        anonymous: anonymous === undefined ? null : { count: anonymous.count, lastAt: anonymous.lastAt },
        users: users.filter((user) => user !== null),
    };
};
