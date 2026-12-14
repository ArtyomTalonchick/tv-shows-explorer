import { describeEvent } from "../describeEvent";

describe("describeEvent", () => {
    it("says that a session started", () => {
        expect(describeEvent({ name: "sessionStarted", payload: { device: "phone", installed: true } })).toBe(
            "Started a session",
        );
    });

    it.each([
        [{ flags: { signUp: false } }, "Flags: signUp = false"],
        [
            { path: "/", flags: { showCard: "poster" as const, announcement: null } },
            'Opened the search; Flags: showCard = "poster", announcement = null',
        ],
    ])("tells what a change of the context holds: %j", (payload, expected) => {
        expect(describeEvent({ name: "contextChanged", payload })).toBe(expected);
    });

    it("names the control clicked", () => {
        expect(describeEvent({ name: "clicked", payload: { target: "favoritesOpener" } })).toBe(
            "Clicked favoritesOpener",
        );
    });

    it.each([
        ["/", "Opened the search"],
        ["/sign-in", "Opened the sign-in page"],
        ["/sign-up", "Opened the sign-up page"],
        ["/somewhere", "Opened /somewhere"],
    ])("names the page opened at %s", (path, expected) => {
        expect(describeEvent({ name: "contextChanged", payload: { path } })).toBe(expected);
    });

    it.each([
        [{ query: "office", genre: null, page: 1, found: 12 }, "Saw page 1 of 12 results for “office”"],
        [{ query: "office", genre: null, page: 1, found: 1 }, "Saw page 1 of 1 result for “office”"],
        [{ query: "office", genre: "Drama", page: 2, found: 5 }, "Saw page 2 of 5 results for “office” in Drama"],
        [{ query: "officee", genre: null, page: 1, found: 0 }, "Found nothing for “officee”"],
    ])("says which results of a search were shown: %j", (payload, expected) => {
        expect(describeEvent({ name: "showsShown", payload })).toBe(expected);
    });

    it.each([
        [{ error: "showsNotLoaded", reason: "connection" }, "Saw an error: the shows did not load — no connection"],
        [{ error: "genreNotChanged" }, "Saw an error: the genre did not change"],
        [{ error: "pageNotLoaded" }, "Saw an error: the page did not load"],
        [{ error: "favoriteNotAdded" }, "Saw an error: the show was not added to the favourites"],
        [{ error: "wrongCredentials" }, "Saw an error: wrong email or password"],
        [{ error: "emailTaken" }, "Saw an error: the email already has an account"],
        [{ error: "signUpFailed" }, "Saw an error: the sign-up did not reach the server"],
    ] as const)("names the error shown: %j", (payload, expected) => {
        expect(describeEvent({ name: "errorShown", payload })).toBe(expected);
    });
});
