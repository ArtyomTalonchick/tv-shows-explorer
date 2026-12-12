import { activityStore } from "~/routes/activity/_stores/activityStore/activityStore";
import { activity } from "../activity";

vi.mock("~/routes/activity/_stores/activityStore/activityStore", () => {
    return { activityStore: { add: vi.fn() } };
});

const event = (at: number, path = "/") => ({
    name: "contextChanged",
    payload: { path },
    at,
    sessionId: "6f1c2a7e-3b0d-4c8e-9f2a-1d5e7b9c0a43",
    userId: "4d2f8a1c-7e3b-4c5d-9a6f-0b1c2d3e4f5a",
    guest: true,
});

// Sends the body as JSON, with no token: the route needs none.
const post = async (body: string) => {
    const response = await activity.request("/events", {
        method: "POST",
        body,
        headers: { "Content-Type": "application/json" },
    });
    return { status: response.status, text: await response.text() };
};

describe("POST /events", () => {
    afterEach(() => {
        vi.resetAllMocks();
    });

    it("stores a batch of a guest, with no token, and answers 204 with no body", async () => {
        const events = [event(100), event(200)];

        expect(await post(JSON.stringify({ events }))).toEqual({ status: 204, text: "" });
        expect(activityStore.add).toHaveBeenCalledWith(events, [
            { userKey: "4d2f8a1c-7e3b-4c5d-9a6f-0b1c2d3e4f5a", guest: true, count: 2, lastAt: 200 },
        ]);
    });

    it.each([
        { case: "an empty batch", body: { events: [] } },
        { case: "a batch of 101 events", body: { events: Array.from({ length: 101 }, (_, i) => event(i + 1)) } },
        { case: "one wrong event", body: { events: [event(100), { ...event(200), name: "showOpened" }] } },
        { case: "a forged user id", body: { events: [{ ...event(100), userId: "users/u1" }] } },
    ])("refuses $case with 400 and stores nothing", async ({ body }) => {
        expect((await post(JSON.stringify(body))).status).toBe(400);
        expect(activityStore.add).not.toHaveBeenCalled();
    });

    it("refuses a body over 64 KB with 413 and stores nothing", async () => {
        const body = JSON.stringify({ events: [event(100, `/${"a".repeat(64 * 1024)}`)] });

        expect(await post(body)).toEqual({ status: 413, text: JSON.stringify({ error: "The batch is too large" }) });
        expect(activityStore.add).not.toHaveBeenCalled();
    });
});
