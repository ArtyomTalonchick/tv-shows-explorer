import { ANONYMOUS_ID } from "@tv-shows-explorer/shared";
import { useState } from "react";
import { useParams } from "react-router";
import { formatEventCount } from "~/logic/activity/formatEventCount";
import { useAnonymous, useUserById, useUsersStatus } from "~/stores/activityUsersStore";

type UsePresenterResult = {
    // The users are being read: the line shows its skeleton.
    loading: boolean;
    // How many events, and since when or whose: «248 events · since 2 Dec», «1 204 events · every visitor who is
    // not signed in, a session each»; null while the users load, or when they could not be read.
    text: string | null;
};

const DAY = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const DAY_OF_YEAR = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

// The day an account was made: «2 Dec», and «28 Nov 2025» in another year than now.
const formatSince = (createdAt: number, now: number): string => {
    const sameYear = new Date(createdAt).getFullYear() === new Date(now).getFullYear();
    return (sameYear ? DAY : DAY_OF_YEAR).format(createdAt);
};

// The line below the title of the history pane.
export const usePresenter = (): UsePresenterResult => {
    // The pane shows only with an id in the address.
    const { id = "" } = useParams();
    const status = useUsersStatus();
    const anonymous = useAnonymous();
    const user = useUserById(id);
    // The moment the pane is first shown: the year of the account is told from it.
    const [now] = useState(Date.now);

    if (status !== "loaded") {
        return { loading: status === "loading", text: null };
    }
    if (id === ANONYMOUS_ID) {
        const count = formatEventCount(anonymous?.count ?? 0);
        return { loading: false, text: `${count} · every visitor who is not signed in, a session each` };
    }
    if (!user) {
        return { loading: false, text: null };
    }
    return { loading: false, text: `${formatEventCount(user.count)} · since ${formatSince(user.createdAt, now)}` };
};
