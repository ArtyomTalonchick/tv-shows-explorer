import type { ActivityUsers } from "@tv-shows-explorer/shared";
import { formatGuestName } from "~/logic/activity/formatGuestName";
import { useGuests, useUsers } from "~/stores/activityUsersStore";
import type { UserRowProps } from "../UserRow/UserRow";

type UsePresenterResult = {
    // The rows of the guests, or null when there is none.
    guests: UserRowProps[] | null;
    // The rows of the users with an account, or null when there is none.
    users: UserRowProps[] | null;
};

const formatGuests = (guests: ActivityUsers["guests"]): UserRowProps[] | null => {
    if (guests.length === 0) {
        return null;
    }
    return guests.map(({ id, count, lastAt }) => ({ id, guest: true, name: formatGuestName(id), count, lastAt }));
};

const formatUsers = (users: ActivityUsers["users"]): UserRowProps[] | null => {
    if (users.length === 0) {
        return null;
    }
    return users.map(({ id, email, count, lastAt }) => ({ id, guest: false, name: email, count, lastAt }));
};

export const usePresenter = (): UsePresenterResult => {
    const guests = useGuests();
    const users = useUsers();

    return {
        guests: formatGuests(guests),
        users: formatUsers(users),
    };
};
