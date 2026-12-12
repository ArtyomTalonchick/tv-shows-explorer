import type { ActivityUsers } from "@tv-shows-explorer/shared";
import { usersStore } from "~/routes/_stores/usersStore/usersStore";
import { activityStore, type ActivitySummary } from "~/routes/activity/_stores/activityStore/activityStore";

// One user of the answer: the summary with the account's email and the time it was made.
type ActivityUser = ActivityUsers["users"][number];

// One guest of the answer: the summary, by the id of the guest.
type ActivityGuest = ActivityUsers["guests"][number];

// The summary of a guest, as the answer names it.
const asGuest = ({ userKey, count, lastAt }: ActivitySummary): ActivityGuest => ({ id: userKey, count, lastAt });

// The summary of a user with its account; null when the id has no account — a forged one that the events named.
const withAccount = async ({ userKey, count, lastAt }: ActivitySummary): Promise<ActivityUser | null> => {
    const user = await usersStore.get(userKey);
    if (user === null) {
        return null;
    }
    return { id: user.id, email: user.email, createdAt: user.createdAt, count, lastAt };
};

// The guests and the users with activity, each newest activity first; a user with its email and the time its account
// was made. A summary that is no guest's and whose user has no account is left out: accepted, see
// `requirements/activity.md`.
export const listActivityUsers = async (): Promise<ActivityUsers> => {
    const summaries = await activityStore.listSummaries();
    const users = await Promise.all(summaries.filter(({ guest }) => !guest).map(withAccount));
    return {
        guests: summaries.filter(({ guest }) => guest).map(asGuest),
        users: users.filter((user) => user !== null),
    };
};
