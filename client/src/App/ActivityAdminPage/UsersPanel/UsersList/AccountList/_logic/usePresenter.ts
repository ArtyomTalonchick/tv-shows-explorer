import { useUsers } from "~/stores/activityUsersStore";
import type { UserRowProps } from "../../_components/UserRow/UserRow";

// The rows of the users with an account, newest activity first, or null when there is none.
export const usePresenter = (): UserRowProps[] | null => {
    const users = useUsers();

    if (users.length === 0) {
        return null;
    }
    return users.map(({ id, email, count, lastAt }) => ({ id, guest: false, name: email, count, lastAt }));
};
