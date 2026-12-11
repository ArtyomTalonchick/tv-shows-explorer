import { ANONYMOUS_ID, type AnalyticsUsers } from "@tv-shows-explorer/shared";
import { useAnonymous, useUsers } from "~/stores/analyticsUsersStore";
import type { UserRowProps } from "../UserRow/UserRow";

type UsePresenterResult = {
    // The row of the anonymous visitors, or null before any of them has an event.
    anonymous: UserRowProps | null;
    // The rows of the users with an account, or null when there is none.
    users: UserRowProps[] | null;
};

const formatAnonymous = (anonymous: AnalyticsUsers["anonymous"]): UserRowProps | null => {
    if (!anonymous) {
        return null;
    }
    return { id: ANONYMOUS_ID, name: "Anonymous", ...anonymous };
};

const formatUsers = (users: AnalyticsUsers["users"]): UserRowProps[] | null => {
    if (users.length === 0) {
        return null;
    }
    return users.map(({ id, email, count, lastAt }) => ({ id, name: email, count, lastAt }));
};

export const usePresenter = (): UsePresenterResult => {
    const anonymous = useAnonymous();
    const users = useUsers();

    return {
        anonymous: formatAnonymous(anonymous),
        users: formatUsers(users),
    };
};
