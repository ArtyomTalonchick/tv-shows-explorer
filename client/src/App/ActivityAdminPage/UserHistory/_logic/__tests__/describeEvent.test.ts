import { describeEvent } from "../describeEvent";

describe("describeEvent", () => {
    it("says that a session started", () => {
        expect(describeEvent({ name: "sessionStarted", payload: { device: "phone", installed: true } })).toBe(
            "Started a session",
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
});
