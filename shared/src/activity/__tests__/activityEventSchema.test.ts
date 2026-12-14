import type { ActivityEvent } from "../activityEventSchema";
import { activityEventSchema } from "../activityEventSchema";

const envelope = {
    at: 1765200000000,
    sessionId: "3b241101-e2bb-4255-8caf-4136c566a962",
    userId: "9a7b5c3d-1e2f-4a6b-8c0d-2e4f6a8b0c1d",
    guest: false,
};

describe("activityEventSchema", () => {
    it.each([
        { name: "sessionStarted", payload: { device: "phone", installed: true } },
        {
            name: "contextChanged",
            payload: { path: "/", flags: { showCard: "poster", signUp: true, announcement: null } },
        },
        { name: "contextChanged", payload: { flags: { signUp: false } } },
        { name: "contextChanged", payload: { path: "/sign-in" } },
        { name: "clicked", payload: { target: "favoritesOpener", data: { place: "hero" } } },
        { name: "clicked", payload: { target: "searchField" } },
        { name: "clicked", payload: { target: "favouritesOpener" } },
        { name: "showsShown", payload: { query: "office", genre: null, page: 1, found: 0 } },
        { name: "errorShown", payload: { error: "showsNotLoaded", reason: "tvmaze" } },
        { name: "errorShown", payload: { error: "pageNotLoaded" } },
        { name: "errorShown", payload: { error: "favoriteNotRemoved" } },
    ])("reads the event $name", (event) => {
        expect(activityEventSchema.parse({ ...envelope, ...event })).toEqual({ ...envelope, ...event });
    });

    it("reads an event of a guest, named by the id of the guest", () => {
        const event = { ...envelope, guest: true, name: "contextChanged", payload: { path: "/" } };
        expect(activityEventSchema.parse(event)).toMatchObject({ userId: envelope.userId, guest: true });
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
        { name: "clicked", payload: { target: "", data: {} } },
        { name: "clicked", payload: { target: "x".repeat(65) } },
        { name: "clicked", payload: { target: "favoritesOpener", data: { count: 3 } } },
        { name: "showsShown", payload: { query: "office", genre: null, page: 1, found: -1 } },
        { name: "errorShown", payload: { error: "showsNotLoaded", reason: "timeout" } },
        { name: "showOpened", payload: {} },
    ])("fails on the payload that does not fit %j", (event) => {
        expect(activityEventSchema.safeParse({ ...envelope, ...event }).success).toBe(false);
    });

    it.each([
        { at: 0 },
        { at: "2026-12-08" },
        { sessionId: "tab-1" },
        { userId: null },
        { userId: "anonymous" },
        { guest: undefined },
    ])("fails on the wrong envelope %j", (wrong) => {
        const event = { ...envelope, name: "contextChanged", payload: { path: "/" }, ...wrong };
        expect(activityEventSchema.safeParse(event).success).toBe(false);
    });

    it("gives the type of each event from the registry", () => {
        expectTypeOf<Extract<ActivityEvent, { name: "sessionStarted" }>["payload"]>().toEqualTypeOf<{
            device: "desktop" | "phone";
            installed: boolean;
        }>();
        expectTypeOf<ActivityEvent["name"]>().toEqualTypeOf<
            "sessionStarted" | "contextChanged" | "clicked" | "showsShown" | "cameBack" | "errorShown"
        >();
    });
});
