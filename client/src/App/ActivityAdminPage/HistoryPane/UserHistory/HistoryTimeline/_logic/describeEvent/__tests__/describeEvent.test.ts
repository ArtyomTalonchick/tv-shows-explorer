import { describeEvent } from "../describeEvent";

describe("describeEvent", () => {
    it("says that a session started", () => {
        expect(describeEvent({ name: "sessionStarted", payload: { device: "phone", installed: true } })).toEqual({
            text: "Session started",
            term: null,
            detail: null,
        });
    });

    it.each([
        [{ path: "/sign-in" }, "path: /sign-in"],
        [{ flags: { signUp: false } }, "signUp: false"],
        [
            { path: "/", flags: { showCard: "poster" as const, announcement: null } },
            "path: /, showCard: poster, announcement: null",
        ],
    ])("lists what a change of the context holds: %j", (payload, detail) => {
        expect(describeEvent({ name: "contextChanged", payload })).toEqual({
            text: "Context changed",
            term: null,
            detail,
        });
    });

    it("names the control clicked, with what it tells", () => {
        const payload = { target: "favoriteToggle", data: { showName: "Dark", action: "add" } };

        expect(describeEvent({ name: "clicked", payload })).toEqual({
            text: "Clicked",
            term: "Favorite toggle",
            detail: "showName: Dark, action: add",
        });
    });

    it("names a control that tells nothing more", () => {
        expect(describeEvent({ name: "clicked", payload: { target: "favoritesOpener" } })).toEqual({
            text: "Clicked",
            term: "Favorites opener",
            detail: null,
        });
    });

    it("tells the search whose results were shown", () => {
        const payload = { query: "office", genre: null, page: 2, found: 5 };

        expect(describeEvent({ name: "showsShown", payload })).toEqual({
            text: "Shows shown for “office”",
            term: null,
            detail: "genre: null, page: 2, found: 5",
        });
    });

    it("says how long the user was away", () => {
        expect(describeEvent({ name: "cameBack", payload: { away: 185_000 } })).toEqual({
            text: "Came back after 3 min",
            term: null,
            detail: null,
        });
    });

    it.each([
        [{ error: "showsNotLoaded", reason: "connection" }, "Shows not loaded", "reason: connection"],
        [{ error: "genreNotChanged" }, "Genre not changed", null],
    ] as const)("names the error shown: %j", (payload, term, detail) => {
        expect(describeEvent({ name: "errorShown", payload })).toEqual({ text: "Error shown:", term, detail });
    });
});
