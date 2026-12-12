import { describeEvent } from "../describeEvent";

describe("describeEvent", () => {
    it("says that a session started", () => {
        expect(describeEvent({ name: "sessionStarted", payload: { device: "phone", installed: true } })).toBe(
            "Started a session",
        );
    });

    it.each([
        [{ path: "/sign-in" }, "Opened the sign-in page"],
        [{ flags: { signUp: false } }, "Flags: signUp = false"],
        [
            { path: "/", flags: { showCard: "poster" as const, announcement: null } },
            'Opened the search; Flags: showCard = "poster", announcement = null',
        ],
    ])("tells what a change of the context holds: %j", (payload, expected) => {
        expect(describeEvent({ name: "contextChanged", payload })).toBe(expected);
    });

    it("names the control clicked", () => {
        expect(describeEvent({ name: "clicked", payload: { target: "favoritesOpener", data: {} } })).toBe(
            "Clicked favoritesOpener",
        );
    });

    it.each([
        ["/", "Opened the search"],
        ["/sign-in", "Opened the sign-in page"],
        ["/sign-up", "Opened the sign-up page"],
        ["/somewhere", "Opened /somewhere"],
    ])("names the page opened at %s", (path, expected) => {
        expect(describeEvent({ name: "pageViewed", payload: { path } })).toBe(expected);
    });

    it("says that the search was opened", () => {
        expect(describeEvent({ name: "searchOpened", payload: {} })).toBe("Opened the search field");
    });

    it("quotes the typed query", () => {
        expect(describeEvent({ name: "queryTyped", payload: { query: "dark" } })).toBe("Typed “dark”");
    });

    it.each([
        [12, "Searched for “office” — 12 results"],
        [1, "Searched for “office” — 1 result"],
        [0, "Searched for “office” — nothing found"],
    ])("says what a search for a query found: %i", (found, expected) => {
        expect(describeEvent({ name: "searchDone", payload: { query: "office", found } })).toBe(expected);
    });

    it.each([
        ["connection", "Search for “dark” failed — no connection"],
        ["tvmaze", "Search for “dark” failed — TVmaze did not answer"],
        ["server", "Search for “dark” failed — the server failed"],
    ] as const)("says why a search failed: %s", (reason, expected) => {
        expect(describeEvent({ name: "searchFailed", payload: { query: "dark", reason } })).toBe(expected);
    });
});
