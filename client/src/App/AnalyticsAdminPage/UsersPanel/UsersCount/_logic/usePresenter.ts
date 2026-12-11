import { useAnonymous, useUsersCount, useUsersStatus } from "~/stores/analyticsAdminStore";

type UsePresenterResult = {
    // The users are being read: the line shows its skeleton.
    loading: boolean;
    // How many users, and whether the anonymous visitors are there too; null when there is nothing to count.
    text: string | null;
};

const formatCount = (count: number, hasAnonymous: boolean): string => {
    const users = count === 1 ? "1 user" : `${count} users`;
    return hasAnonymous ? `${users} and the anonymous visitors` : users;
};

// The line below the title of the users panel.
export const usePresenter = (): UsePresenterResult => {
    const status = useUsersStatus();
    const count = useUsersCount();
    const anonymous = useAnonymous();

    if (status !== "loaded") {
        return { loading: status === "loading", text: null };
    }
    return { loading: false, text: formatCount(count, anonymous !== null) };
};
