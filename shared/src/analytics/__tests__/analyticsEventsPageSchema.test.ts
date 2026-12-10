import { analyticsEventsPageSchema } from "../analyticsEventsPageSchema";

const event = {
    at: 1765200000000,
    sessionId: "3b241101-e2bb-4255-8caf-4136c566a962",
    userId: null,
    flags: { showCard: "poster", signUp: true, announcement: null },
    name: "pageViewed",
    payload: { path: "/" },
};

describe("analyticsEventsPageSchema", () => {
    it.each([
        { case: "a page with more after it", page: { events: [event], next: "kQ2m8xYbT4fN1pLz7cRd" } },
        { case: "the last page", page: { events: [event], next: null } },
        { case: "no events at all", page: { events: [], next: null } },
    ])("reads $case", ({ page }) => {
        expect(analyticsEventsPageSchema.parse(page)).toEqual(page);
    });

    it.each([
        { case: "a wrong event", page: { events: [{ ...event, name: "showOpened" }], next: null } },
        { case: "no next", page: { events: [event] } },
    ])("fails on $case", ({ page }) => {
        expect(analyticsEventsPageSchema.safeParse(page).success).toBe(false);
    });
});
