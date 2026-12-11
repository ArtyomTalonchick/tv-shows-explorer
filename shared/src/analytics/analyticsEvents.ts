import { z } from "zod";

// Every analytics event of the app, by its name: the schema of its payload. Adding an event is one line here; the
// schema of an event and its type come from this list. A payload never holds an email, a password or a token.
export const analyticsEvents = {
    // A tab opened the app: the kind of device and whether the app runs installed.
    sessionStarted: z.object({ device: z.enum(["desktop", "phone"]), installed: z.boolean() }),
    // A page was opened, by its address.
    pageViewed: z.object({ path: z.string().startsWith("/") }),
    // The search was opened: the start screen gave way to the results screen.
    searchOpened: z.object({}),
    // The user typed a query and stopped: the query searched for, trimmed.
    queryTyped: z.object({ query: z.string().min(1) }),
};

export type AnalyticsEventName = keyof typeof analyticsEvents;
