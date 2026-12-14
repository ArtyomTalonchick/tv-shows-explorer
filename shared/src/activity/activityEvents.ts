import { z } from "zod";
import { featureFlags, type FeatureFlagName } from "../featureFlags";
import { failureReasonSchema } from "./failureReasonSchema";

// The schema of each flag by its name, with no default and optional.
type FlagChangesShape = {
    [K in FeatureFlagName]: z.ZodOptional<ReturnType<(typeof featureFlags)[K]["schema"]["unwrap"]>>;
};

// The flags whose value changed, built from the registry of the flags: a flag given is checked by its own schema, a
// missing one stays missing — it did not change, and gets no default — and an unknown one is dropped.
// `Object.fromEntries` loses the names of the keys, so the shape gets its type back.
const flagChangesShape = Object.fromEntries(
    Object.entries(featureFlags).map(([name, { schema }]) => [name, schema.unwrap().optional()]),
);
const flagChangesSchema = z.object(flagChangesShape as FlagChangesShape);

// Every activity event of the app, by its name: the schema of its payload. Adding an event is one line here; the
// schema of an event and its type come from this list. A payload never holds an email, a password or a token.
export const activityEvents = {
    // A tab opened the app: the kind of device and whether the app runs installed.
    sessionStarted: z.object({ device: z.enum(["desktop", "phone"]), installed: z.boolean() }),
    // The context of the events changed: the page, by its address, and the flags whose value changed. The first one
    // after a load of the tab holds the whole context; a later one only what changed.
    contextChanged: z.object({ path: z.string().startsWith("/").optional(), flags: flagChangesSchema.optional() }),
    // A marked control was clicked: which one, by the name its `data-activity` carries, and what its tracking attributes
    // tell, when they tell more — never its text or its value. Any name is taken, so a mistyped one is still stored.
    clicked: z.object({ target: z.string().min(1).max(64), data: z.record(z.string(), z.string()).optional() }),
    // The results of a search were shown: the query, the genre (`null` for all) and the page on screen, and the number
    // of the shows of that genre found for the query, 0 when nothing was found. Once for each answer.
    showsShown: z.object({
        query: z.string().min(1),
        genre: z.string().nullable(),
        page: z.int().positive(),
        found: z.int().nonnegative(),
    }),
    // The user came back to the tab: it was hidden for more than a minute and is shown again; `away` is how long it was
    // hidden, in ms.
    cameBack: z.object({ away: z.int().positive() }),
    // An error was shown: the shows did not load (`showsNotLoaded`, the error with Retry); a toast said that the
    // genre did not change, the page did not load, a show was not added to the favourites or not removed from them,
    // or the favourites did not load on start; or a form said that the email and the password are wrong, that the email has an account, or that the
    // server did not answer the sign-in or the sign-up. `reason` when the app tells why.
    errorShown: z.object({
        error: z.enum([
            "showsNotLoaded",
            "genreNotChanged",
            "pageNotLoaded",
            "favoriteNotAdded",
            "favoriteNotRemoved",
            "favoritesNotLoaded",
            "wrongCredentials",
            "emailTaken",
            "signInFailed",
            "signUpFailed",
        ]),
        reason: failureReasonSchema.optional(),
    }),
};

export type ActivityEventName = keyof typeof activityEvents;
