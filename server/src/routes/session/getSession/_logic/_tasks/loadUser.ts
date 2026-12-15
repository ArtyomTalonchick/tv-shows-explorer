import type { User } from "@tv-shows-explorer/shared";
import { usersStore } from "~/routes/_stores/usersStore/usersStore";
import { toUser } from "~/utils/users/toUser";

// The user of this id as the API shows it, or null when the account is gone.
export const loadUser = async (id: string): Promise<User | null> => {
    const stored = await usersStore.get(id);
    if (stored === null) {
        return null;
    }
    return toUser(stored);
};
