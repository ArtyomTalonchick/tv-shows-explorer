import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { featureFlagsSchema } from "@tv-shows-explorer/shared";
import { postAnalyticsEvents } from "../postAnalyticsEvents";

const EVENT: AnalyticsEvent = {
    name: "pageViewed",
    payload: { path: "/" },
    at: 1_765_000_000_000,
    sessionId: "6f1c1f0e-6a4b-4a4e-9a51-0b8f2f1c9d10",
    userId: null,
    flags: featureFlagsSchema.parse({}),
};

describe("postAnalyticsEvents", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("sends the events as a batch, with no session, kept alive", async () => {
        const fetchMock = vi.fn(async () => new Response(null, { status: 204 }));
        vi.stubGlobal("fetch", fetchMock);

        await expect(postAnalyticsEvents({ events: [EVENT] })).resolves.toBeUndefined();
        const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        expect(url).toBe("/api/analytics/events");
        expect(init.method).toBe("POST");
        expect(init.keepalive).toBe(true);
        expect(JSON.parse(init.body as string)).toEqual({ events: [EVENT] });
        expect(new Headers(init.headers).get("Authorization")).toBeNull();
    });

    it("rejects when the server refuses the batch", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => new Response(null, { status: 400 })),
        );

        await expect(postAnalyticsEvents({ events: [EVENT] })).rejects.toThrow("400");
    });
});
