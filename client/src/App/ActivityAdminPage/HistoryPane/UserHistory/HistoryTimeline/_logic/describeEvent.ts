import type { ActivityEvent, ActivityEventName } from "@tv-shows-explorer/shared";
import type { EventDescription } from "../types";

// The payload of the event of the registry by its name.
type PayloadOf<N extends ActivityEventName> = Extract<ActivityEvent, { name: N }>["payload"];

// A line for every event of the registry: a new event without one is a type error.
type EventTexts = { [N in ActivityEventName]: (payload: PayloadOf<N>) => EventDescription };

// A name in camelCase as words, the first one capitalised: «favoriteToggle» is «Favorite toggle».
const formatTerm = (name: string): string => {
    const words = name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
    return words.charAt(0).toUpperCase() + words.slice(1);
};

// A value of a field as it is: a text with no quotes, anything else as JSON.
const formatValue = (value: unknown): string => {
    if (typeof value === "string") {
        return value;
    }
    return JSON.stringify(value);
};

// The fields given, each with its value: «genre: Drama, page: 2»; null when none is given.
const formatFields = (fields: Record<string, unknown>): string | null => {
    const given = Object.entries(fields).filter(([, value]) => value !== undefined);
    if (given.length === 0) {
        return null;
    }
    return given.map(([name, value]) => `${name}: ${formatValue(value)}`).join(", ");
};

const EVENT_TEXTS: EventTexts = {
    sessionStarted: () => ({ text: "Session started", term: null, detail: null }),
    contextChanged: ({ path, flags }) => ({
        text: "Context changed",
        term: null,
        detail: formatFields({ path, ...flags }),
    }),
    clicked: ({ target, data }) => ({ text: "Clicked", term: formatTerm(target), detail: formatFields({ ...data }) }),
    showsShown: ({ query, genre, page, found }) => ({
        text: `Shows shown for “${query}”`,
        term: null,
        detail: formatFields({ genre, page, found }),
    }),
    errorShown: ({ error, reason }) => ({
        text: "Error shown:",
        term: formatTerm(error),
        detail: formatFields({ reason }),
    }),
};

type DescribeEventParams<N extends ActivityEventName> = {
    name: N;
    payload: PayloadOf<N>;
};

// The event as a line of the history: what happened, the name it is about and the fields of its payload.
export const describeEvent = <N extends ActivityEventName>({
    name,
    payload,
}: DescribeEventParams<N>): EventDescription => {
    return EVENT_TEXTS[name](payload);
};
