import type { AnalyticsEvent, AnalyticsEventName } from "@tv-shows-explorer/shared";

// The payload of the event of the registry by its name.
type PayloadOf<N extends AnalyticsEventName> = Extract<AnalyticsEvent, { name: N }>["payload"];

// A line of text for every event of the registry: a new event without one is a type error.
type EventTexts = { [N in AnalyticsEventName]: (payload: PayloadOf<N>) => string };

// The pages of the app by their address, as the history names them. The admin area sends no events.
const PAGE_NAMES: Record<string, string> = {
    "/": "the search",
    "/sign-in": "the sign-in page",
    "/sign-up": "the sign-up page",
};

const EVENT_TEXTS: EventTexts = {
    sessionStarted: () => "Started a session",
    pageViewed: ({ path }) => `Opened ${PAGE_NAMES[path] ?? path}`,
    searchOpened: () => "Opened the search field",
    queryTyped: ({ query }) => `Typed “${query}”`,
};

type DescribeEventParams<N extends AnalyticsEventName> = {
    name: N;
    payload: PayloadOf<N>;
};

// The event as a sentence of the history: what the user did, in plain words.
export const describeEvent = <N extends AnalyticsEventName>({ name, payload }: DescribeEventParams<N>): string => {
    return EVENT_TEXTS[name](payload);
};
