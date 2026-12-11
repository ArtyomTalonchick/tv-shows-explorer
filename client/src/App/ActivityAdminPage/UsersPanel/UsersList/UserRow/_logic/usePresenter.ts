import { ANONYMOUS_ID } from "@tv-shows-explorer/shared";
import { useState } from "react";
import { useLocation, useParams } from "react-router";
import { formatLastActivity } from "./formatLastActivity";

export type UserRowProps = {
    id: string;
    // The email of the user, or the name of the anonymous group.
    name: string;
    // The number of events.
    count: number;
    // The time of the latest event, in ms since the epoch.
    lastAt: number;
};

// The avatar of a row: the initial of a user, or the users icon of the anonymous group.
export type UserAvatar = "user" | "anonymous";

type UsePresenterResult = {
    avatar: UserAvatar;
    // The initial of a user's email, or null for the anonymous group, whose avatar is the users icon.
    initial: string | null;
    name: string;
    // The number of events and the last activity, «248 events · 5 min ago».
    meta: string;
    // The address of the history, with the hash of the current one: the admin token goes on with the owner.
    to: string;
    // Marks the row whose history is shown, for the bar and for a screen reader; none on the others.
    ariaCurrent: "true" | undefined;
};

const NUMBER = new Intl.NumberFormat("en-US");

// A number with its thousands set apart by a space that does not break the line, as the mockup writes them: «1 204».
const formatCount = (count: number): string => NUMBER.format(count).replaceAll(",", " ");

export const usePresenter = ({ id, name, count, lastAt }: UserRowProps): UsePresenterResult => {
    const { hash } = useLocation();
    const params = useParams();
    // The moment the row is first shown: the last activity is told from it.
    const [now] = useState(Date.now);
    const events = count === 1 ? "1 event" : `${formatCount(count)} events`;

    const isAnonymous = id === ANONYMOUS_ID;

    return {
        avatar: isAnonymous ? "anonymous" : "user",
        initial: isAnonymous ? null : name.charAt(0),
        name,
        meta: `${events} · ${formatLastActivity(lastAt, now)}`,
        to: `/admin/analytics/${id}${hash}`,
        ariaCurrent: params.id === id ? "true" : undefined,
    };
};
