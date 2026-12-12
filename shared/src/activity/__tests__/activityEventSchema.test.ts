import type { ActivityEvent } from "../activityEventSchema";
import { activityEventSchema } from "../activityEventSchema";

const envelope = {
    at: 1765200000000,
    sessionId: "3b241101-e2bb-4255-8caf-4136c566a962",
    userId: "9a7b5c3d-1e2f-4a6b-8c0d-2e4f6a8b0c1d",
    flags: { showCard: "poster", signUp: true, announcement: null },
};

describe("activityEventSchema", () => {
    it.each([
        { name: "sessionStarted", payload: { device: "phone", installed: true } },
        { name: "contextChanged", payload: { path: "/", flags: envelope.flags } },
        { name: "contextChanged", payload: { flags: { signUp: false } } },
        { name: "contextChanged", payload: { path: "/sign-in" } },
        { name: "clicked", payload: { target: "favoritesOpener", data: { place: "hero" } } },
        { name: "pageViewed", payload: { path: "/sign-in" } },
        { name: "searchDone", payload: { query: "office", found: 0 } },
        { name: "searchFailed", payload: { query: "dark", reason: "tvmaze" } },
    ])("reads the event $name", (event) => {
        expect(activityEventSchema.parse({ ...envelope, ...event })).toEqual({ ...envelope, ...event });
    });

    it("reads an event of a guest", () => {
        const event = { ...envelope, userId: null, name: "pageViewed", payload: { path: "/" } };
        expect(activityEventSchema.parse(event).userId).toBeNull();
    });

    it("gives a missing flag its default", () => {
        const event = { ...envelope, flags: {}, name: "pageViewed", payload: { path: "/" } };
        expect(activityEventSchema.parse(event).flags).toEqual(envelope.flags);
    });

    it("drops a flag of a change of the context that the registry does not list", () => {
        const event = { ...envelope, name: "contextChanged", payload: { flags: { signUp: false, newSearch: true } } };
        expect(activityEventSchema.parse(event).payload).toEqual({ flags: { signUp: false } });
    });

    it.each([
        { name: "sessionStarted", payload: { device: "tablet", installed: true } },
        { name: "contextChanged", payload: { path: "sign-in" } },
        { name: "contextChanged", payload: { flags: { signUp: "yes" } } },
        { name: "sessionStarted", payload: { device: "phone" } },
        { name: "clicked", payload: { target: "somewhere", data: {} } },
        { name: "clicked", payload: { target: "favoritesOpener", data: { count: 3 } } },
        { name: "pageViewed", payload: { path: "sign-in" } },
        { name: "pageViewed", payload: { device: "phone", installed: true } },
        { name: "searchDone", payload: { query: "office", found: -1 } },
        { name: "searchFailed", payload: { query: "dark", reason: "timeout" } },
        { name: "showOpened", payload: {} },
    ])("fails on the payload that does not fit %j", (event) => {
        expect(activityEventSchema.safeParse({ ...envelope, ...event }).success).toBe(false);
    });

    it.each([
        { at: 0 },
        { at: "2026-12-08" },
        { sessionId: "tab-1" },
        { userId: undefined },
        { userId: "anonymous" },
        { flags: { signUp: "yes" } },
    ])("fails on the wrong envelope %j", (wrong) => {
        const event = { ...envelope, name: "pageViewed", payload: { path: "/" }, ...wrong };
        expect(activityEventSchema.safeParse(event).success).toBe(false);
    });

    it("gives the type of each event from the registry", () => {
        expectTypeOf<Extract<ActivityEvent, { name: "sessionStarted" }>["payload"]>().toEqualTypeOf<{
            device: "desktop" | "phone";
            installed: boolean;
        }>();
        expectTypeOf<Extract<ActivityEvent, { name: "pageViewed" }>["payload"]>().toEqualTypeOf<{ path: string }>();
        expectTypeOf<ActivityEvent["name"]>().toEqualTypeOf<
            | "sessionStarted"
            | "contextChanged"
            | "clicked"
            | "pageViewed"
            | "searchOpened"
            | "queryTyped"
            | "searchDone"
            | "searchFailed"
        >();
    });
});
