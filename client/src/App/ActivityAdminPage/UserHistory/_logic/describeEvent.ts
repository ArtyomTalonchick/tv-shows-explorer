import type { ActivityEvent, ActivityEventName } from "@tv-shows-explorer/shared";

// The payload of the event of the registry by its name.
type PayloadOf<N extends ActivityEventName> = Extract<ActivityEvent, { name: N }>["payload"];

// A line of text for every event of the registry: a new event without one is a type error.
type EventTexts = { [N in ActivityEventName]: (payload: PayloadOf<N>) => string };

// The pages of the app by their address, as the history names them. The admin area sends no events.
const PAGE_NAMES: Record<string, string> = {
    "/": "the search",
    "/sign-in": "the sign-in page",
    "/sign-up": "the sign-up page",
};

// The number of the shows a search found, in words.
const describeFound = (found: number): string => {
    if (found === 0) {
        return "nothing found";
    }
    if (found === 1) {
        return "1 result";
    }
    return `${found} results`;
};

const EVENT_TEXTS: EventTexts = {
    sessionStarted: () => "Started a session",
    pageViewed: ({ path }) => `Opened ${PAGE_NAMES[path] ?? path}`,
    searchOpened: () => "Opened the search field",
    queryTyped: ({ query }) => `Typed “${query}”`,
    searchDone: ({ query, found }) => `Searched for “${query}” — ${describeFound(found)}`,
};

type DescribeEventParams<N extends ActivityEventName> = {
    name: N;
    payload: PayloadOf<N>;
};

// The event as a sentence of the history: what the user did, in plain words.
export const describeEvent = <N extends ActivityEventName>({ name, payload }: DescribeEventParams<N>): string => {
    return EVENT_TEXTS[name](payload);
};
