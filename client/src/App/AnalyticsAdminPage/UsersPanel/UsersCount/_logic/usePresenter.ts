import { useAnonymous, useUsersCount, useUsersStatus } from "~/stores/analyticsAdminStore";

// The line below the title: how many users, and whether the anonymous visitors are there too; null while they load.
export const usePresenter = (): string | null => {
    const status = useUsersStatus();
    const count = useUsersCount();
    const anonymous = useAnonymous();

    if (status === "loading") {
        return null;
    }
    const users = count === 1 ? "1 user" : `${count} users`;
    return anonymous ? `${users} and the anonymous visitors` : users;
};
