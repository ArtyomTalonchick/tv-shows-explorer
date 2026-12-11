import { useAnonymous, useHasEvents, useUsersCount, useUsersStatus } from "~/stores/analyticsAdminStore";

type UsePresenterResult = {
    // The users are being read: the line shows its skeleton.
    loading: boolean;
    // How many users, and whether the anonymous visitors are there too, or that there are none; null while the users
    // load or when they could not be read.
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
    const hasEvents = useHasEvents();

    if (status !== "loaded") {
        return { loading: status === "loading", text: null };
    }
    if (!hasEvents) {
        return { loading: false, text: "No events yet" };
    }
    return { loading: false, text: formatCount(count, anonymous !== null) };
};
