import { z } from "zod";
import { CLICK_TARGETS } from "./clickTargets";
import { failureReasonSchema } from "./failureReasonSchema";

// Every activity event of the app, by its name: the schema of its payload. Adding an event is one line here; the
// schema of an event and its type come from this list. A payload never holds an email, a password or a token.
export const activityEvents = {
    // A tab opened the app: the kind of device and whether the app runs installed.
    sessionStarted: z.object({ device: z.enum(["desktop", "phone"]), installed: z.boolean() }),
    // A marked control was clicked: which one, and what its tracking attributes tell — never its text or its value.
    clicked: z.object({ target: z.enum(CLICK_TARGETS), data: z.record(z.string(), z.string()) }),
    // A page was opened, by its address.
    pageViewed: z.object({ path: z.string().startsWith("/") }),
    // The search was opened: the start screen gave way to the results screen.
    searchOpened: z.object({}),
    // The user typed a query and stopped: the query searched for, trimmed.
    queryTyped: z.object({ query: z.string().min(1) }),
    // A search answered: the query and the number of the shows found for it, 0 when nothing was found.
    searchDone: z.object({ query: z.string().min(1), found: z.number().int().nonnegative() }),
    // A search failed: the query and why.
    searchFailed: z.object({ query: z.string().min(1), reason: failureReasonSchema }),
};

export type ActivityEventName = keyof typeof activityEvents;
