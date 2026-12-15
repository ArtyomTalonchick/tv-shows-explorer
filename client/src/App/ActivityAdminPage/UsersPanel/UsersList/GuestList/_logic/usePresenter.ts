import { formatGuestName } from "~/utils/activity/formatGuestName";
import { useGuests } from "~/stores/activityUsersStore";
import type { UserRowProps } from "../../_components/UserRow/UserRow";

// The rows of the guests, newest activity first, or null when there is none.
export const usePresenter = (): UserRowProps[] | null => {
    const guests = useGuests();

    if (guests.length === 0) {
        return null;
    }
    return guests.map(({ id, count, lastAt }) => ({ id, guest: true, name: formatGuestName(id), count, lastAt }));
};
