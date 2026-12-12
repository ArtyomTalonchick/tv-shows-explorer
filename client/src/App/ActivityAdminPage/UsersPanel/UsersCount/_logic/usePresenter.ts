import { useGuestsCount, useHasEvents, useUsersCount, useUsersStatus } from "~/stores/activityUsersStore";

type UsePresenterResult = {
    // The users are being read: the line shows its skeleton.
    loading: boolean;
    // How many users and guests, «4 users and 7 guests», or that there are none; null while the users load or when
    // they could not be read.
    text: string | null;
};

// «1 user», «7 guests»; none for 0.
const formatOne = (count: number, one: string): string | null => {
    if (count === 0) {
        return null;
    }
    return count === 1 ? `1 ${one}` : `${count} ${one}s`;
};

// The users and the guests there are, «4 users and 7 guests», «1 guest».
const formatCount = (usersCount: number, guestsCount: number): string => {
    const parts = [formatOne(usersCount, "user"), formatOne(guestsCount, "guest")];
    return parts.filter((part) => part !== null).join(" and ");
};

// The line below the title of the users panel.
export const usePresenter = (): UsePresenterResult => {
    const status = useUsersStatus();
    const usersCount = useUsersCount();
    const guestsCount = useGuestsCount();
    const hasEvents = useHasEvents();

    if (status !== "loaded") {
        return { loading: status === "loading", text: null };
    }
    if (!hasEvents) {
        return { loading: false, text: "No events yet" };
    }
    return { loading: false, text: formatCount(usersCount, guestsCount) };
};
