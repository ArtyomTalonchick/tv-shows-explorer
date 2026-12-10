import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { analyticsStore } from "../analyticsStore";

// A fake Firestore: a batch records what it sets, and the commits; a document is its path, an auto id counted. A query
// records its order and answers the documents of `stored`.
const { initializeApp, writes, commits, orders, stored } = vi.hoisted(() => {
    return {
        initializeApp: vi.fn(),
        writes: [] as unknown[],
        commits: vi.fn(),
        orders: [] as unknown[],
        stored: [] as { id: string; data: unknown }[],
    };
});

vi.mock("firebase-admin/app", () => {
    return { getApps: () => initializeApp.mock.calls, initializeApp };
});

vi.mock("firebase-admin/firestore", () => {
    let autoIds = 0;
    const collection = (name: string) => ({
        doc: (id?: string) => `${name}/${id ?? `auto${++autoIds}`}`,
        orderBy: (field: string, direction: string) => {
            orders.push({ name, field, direction });
            return { get: async () => ({ docs: stored.map(({ id, data }) => ({ id, data: () => data })) }) };
        },
    });
    const batch = () => {
        const pending: unknown[] = [];
        return {
            set: (path: string, data: unknown, options?: unknown) => pending.push({ path, data, options }),
            commit: async () => {
                writes.push(...pending);
                commits();
            },
        };
    };
    return {
        getFirestore: () => ({ collection, batch }),
        FieldValue: { increment: (by: number) => ({ increment: by }) },
        Timestamp: { fromMillis: (ms: number) => ({ ms }) },
    };
});

const NOW = Date.UTC(2026, 11, 9);
const DAY = 24 * 60 * 60 * 1000;

const event = (at: number, userId: string | null): AnalyticsEvent => ({
    name: "pageViewed",
    payload: { path: "/" },
    at,
    sessionId: "6f1c2a7e-3b0d-4c8e-9f2a-1d5e7b9c0a43",
    userId,
    flags: { showCard: "poster", signUp: true, announcement: null },
});

describe("analyticsStore", () => {
    beforeEach(() => {
        vi.useFakeTimers({ now: NOW });
    });

    afterEach(() => {
        writes.length = 0;
        orders.length = 0;
        stored.length = 0;
        commits.mockReset();
        vi.useRealTimers();
    });

    it("starts Firebase on the first call, not on import, and only once", async () => {
        expect(initializeApp).not.toHaveBeenCalled();

        await analyticsStore.add([event(1, null)], []);
        await analyticsStore.add([event(2, null)], []);

        expect(initializeApp).toHaveBeenCalledTimes(1);
    });

    it("writes the events and the summaries in one batch, the events kept for 30 days", async () => {
        const events = [event(100, "u1"), event(200, null)];

        await analyticsStore.add(events, [
            { userKey: "u1", count: 1, lastAt: 100 },
            { userKey: "anonymous", count: 1, lastAt: 200 },
        ]);

        expect(commits).toHaveBeenCalledTimes(1);
        expect(writes).toEqual([
            {
                path: expect.stringMatching(/^analyticsEvents\/auto\d+$/) as unknown,
                data: { ...events[0], expiresAt: { ms: NOW + 30 * DAY } },
                options: undefined,
            },
            {
                path: expect.stringMatching(/^analyticsEvents\/auto\d+$/) as unknown,
                data: { ...events[1], expiresAt: { ms: NOW + 30 * DAY } },
                options: undefined,
            },
            { path: "analyticsUsers/u1", data: { count: { increment: 1 }, lastAt: 100 }, options: { merge: true } },
            {
                path: "analyticsUsers/anonymous",
                data: { count: { increment: 1 }, lastAt: 200 },
                options: { merge: true },
            },
        ]);
    });

    it("lists the summaries, newest activity first, each named by its document", async () => {
        stored.push(
            { id: "u1", data: { count: 3, lastAt: 300 } },
            { id: "anonymous", data: { count: 5, lastAt: 200 } },
        );

        expect(await analyticsStore.listSummaries()).toEqual([
            { userKey: "u1", count: 3, lastAt: 300 },
            { userKey: "anonymous", count: 5, lastAt: 200 },
        ]);
        expect(orders).toEqual([{ name: "analyticsUsers", field: "lastAt", direction: "desc" }]);
    });
});
