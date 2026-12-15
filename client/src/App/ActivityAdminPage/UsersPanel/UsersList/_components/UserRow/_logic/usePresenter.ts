import { useState } from "react";
import { useLocation, useParams } from "react-router";
import { formatEventCount } from "~/utils/activity/formatEventCount";
import { formatLastActivity } from "./_utils/formatLastActivity";

export type UserRowProps = {
    id: string;
    // The row is a guest's.
    guest: boolean;
    // The email of the user, or the name of the guest.
    name: string;
    // The number of events.
    count: number;
    // The time of the latest event, in ms since the epoch.
    lastAt: number;
};

// The avatar of a row: the initial of a user, or the user icon of a guest.
export type UserAvatar = "user" | "guest";

type UsePresenterResult = {
    avatar: UserAvatar;
    // The initial of a user's email, or null for a guest, whose avatar is the user icon.
    initial: string | null;
    name: string;
    // The number of events and the last activity, «248 events · 5 min ago».
    meta: string;
    // The address of the history, with the hash of the current one: the admin token goes on with the owner.
    to: string;
    // Marks the row whose history is shown, for the bar and for a screen reader; none on the others.
    ariaCurrent: "true" | undefined;
};

export const usePresenter = ({ id, guest, name, count, lastAt }: UserRowProps): UsePresenterResult => {
    const { hash } = useLocation();
    const params = useParams();
    // The moment the row is first shown: the last activity is told from it.
    const [now] = useState(Date.now);

    return {
        avatar: guest ? "guest" : "user",
        initial: guest ? null : name.charAt(0),
        name,
        meta: `${formatEventCount(count)} · ${formatLastActivity(lastAt, now)}`,
        to: `/admin/analytics/${id}${hash}`,
        ariaCurrent: params.id === id ? "true" : undefined,
    };
};
