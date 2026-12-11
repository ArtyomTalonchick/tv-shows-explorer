import { ANONYMOUS_ID, type ActivityUsers } from "@tv-shows-explorer/shared";
import { usersStore } from "~/routes/_stores/usersStore/usersStore";
import { activityStore, type ActivitySummary } from "~/routes/activity/_stores/activityStore/activityStore";

// One user of the answer: the summary with the account's email and the time it was made.
type ActivityUser = ActivityUsers["users"][number];

// The summary of a user with its account; null when the id has no account — a forged one that the events named.
const withAccount = async ({ userKey, count, lastAt }: ActivitySummary): Promise<ActivityUser | null> => {
    const user = await usersStore.get(userKey);
    if (user === null) {
        return null;
    }
    return { id: user.id, email: user.email, createdAt: user.createdAt, count, lastAt };
};

// The users with activity, newest activity first, each with its email and the time its account was made, and the
// guests apart as one group. A summary whose user has no account is left out: accepted, see
// `requirements/activity.md`.
export const listActivityUsers = async (): Promise<ActivityUsers> => {
    const summaries = await activityStore.listSummaries();
    const anonymous = summaries.find(({ userKey }) => userKey === ANONYMOUS_ID);
    const users = await Promise.all(summaries.filter(({ userKey }) => userKey !== ANONYMOUS_ID).map(withAccount));
    return {
        anonymous: anonymous === undefined ? null : { count: anonymous.count, lastAt: anonymous.lastAt },
        users: users.filter((user) => user !== null),
    };
};
