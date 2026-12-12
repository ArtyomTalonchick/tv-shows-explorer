import { activityBatchSchema } from "../activityBatchSchema";

const event = {
    at: 1765200000000,
    sessionId: "3b241101-e2bb-4255-8caf-4136c566a962",
    userId: null,
    flags: { showCard: "poster", signUp: true, announcement: null },
    name: "contextChanged",
    payload: { path: "/" },
};

describe("activityBatchSchema", () => {
    it.each([1, 100])("reads a batch of %i events", (count) => {
        expect(activityBatchSchema.parse({ events: Array(count).fill(event) }).events).toHaveLength(count);
    });

    it.each([0, 101])("fails on a batch of %i events", (count) => {
        expect(activityBatchSchema.safeParse({ events: Array(count).fill(event) }).success).toBe(false);
    });

    it("fails on a batch with one wrong event", () => {
        const wrong = { ...event, payload: { path: "sign-in" } };
        expect(activityBatchSchema.safeParse({ events: [event, wrong] }).success).toBe(false);
    });
});
