import type { ActivityEvent, ActivityEventName, FailureReason } from "@tv-shows-explorer/shared";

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

// The number of the shows a search found, at least one, in words.
const describeFound = (found: number): string => {
    if (found === 1) {
        return "1 result";
    }
    return `${found} results`;
};

// Why a request failed, in words.
const FAILURE_REASONS: Record<FailureReason, string> = {
    connection: "no connection",
    tvmaze: "TVmaze did not answer",
    server: "the server failed",
};

// The results of a search shown: the page of the found shows, of a genre when one was chosen, or that nothing was found.
const describeShowsShown = ({ query, genre, page, found }: PayloadOf<"showsShown">): string => {
    if (found === 0) {
        return `Found nothing for “${query}”`;
    }
    const genreText = genre === null ? "" : ` in ${genre}`;
    return `Saw page ${page} of ${describeFound(found)} for “${query}”${genreText}`;
};

// The errors, by what the user saw.
const ERROR_TEXTS: Record<PayloadOf<"errorShown">["error"], string> = {
    showsNotLoaded: "Saw an error: the shows did not load",
    genreNotChanged: "Saw an error: the genre did not change",
    pageNotLoaded: "Saw an error: the page did not load",
    favoriteNotAdded: "Saw an error: the show was not added to the favourites",
    favoriteNotRemoved: "Saw an error: the show was not removed from the favourites",
    wrongCredentials: "Saw an error: wrong email or password",
    emailTaken: "Saw an error: the email already has an account",
    signInFailed: "Saw an error: the sign-in did not reach the server",
    signUpFailed: "Saw an error: the sign-up did not reach the server",
};

// An error shown, and why it came when the event tells it.
const describeErrorShown = ({ error, reason }: PayloadOf<"errorShown">): string => {
    if (reason === undefined) {
        return ERROR_TEXTS[error];
    }
    return `${ERROR_TEXTS[error]} — ${FAILURE_REASONS[reason]}`;
};

// The page opened, by its address.
const describePage = (path: string): string => {
    return `Opened ${PAGE_NAMES[path] ?? path}`;
};

// The flags of a change of the context, each with its value: «signUp = false, showCard = "poster"».
const describeFlags = (flags: Record<string, unknown>): string => {
    return Object.entries(flags)
        .map(([name, value]) => `${name} = ${JSON.stringify(value)}`)
        .join(", ");
};

// A change of the context: the page opened and the flags set, each when the change holds it.
const describeContextChange = ({ path, flags }: PayloadOf<"contextChanged">): string => {
    const page = path === undefined ? null : describePage(path);
    const flagsText = flags === undefined ? null : `Flags: ${describeFlags(flags)}`;
    return [page, flagsText].filter((part) => part !== null).join("; ");
};

const EVENT_TEXTS: EventTexts = {
    sessionStarted: () => "Started a session",
    contextChanged: describeContextChange,
    clicked: ({ target }) => `Clicked ${target}`,
    showsShown: describeShowsShown,
    errorShown: describeErrorShown,
};

type DescribeEventParams<N extends ActivityEventName> = {
    name: N;
    payload: PayloadOf<N>;
};

// The event as a sentence of the history: what the user did, in plain words.
export const describeEvent = <N extends ActivityEventName>({ name, payload }: DescribeEventParams<N>): string => {
    return EVENT_TEXTS[name](payload);
};
