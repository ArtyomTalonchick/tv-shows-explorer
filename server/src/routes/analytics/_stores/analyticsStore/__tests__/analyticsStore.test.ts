import type { AnalyticsEvent } from "@tv-shows-explorer/shared";
import { analyticsStore } from "../analyticsStore";

// A fake Firestore: a batch records what it sets, and the commits; a document is its path, an auto id counted. A query
// records the calls that built it and answers the documents of `stored`; a document read by its id exists when
// `stored` holds it.
const { initializeApp, writes, commits, queries, stored } = vi.hoisted(() => {
    return {
        initializeApp: vi.fn(),
        writes: [] as unknown[],
        commits: vi.fn(),
        queries: [] as unknown[][],
        stored: [] as { id: string; data: unknown }[],
    };
});

vi.mock("firebase-admin/app", () => {
    return { getApps: () => initializeApp.mock.calls, initializeApp };
});

vi.mock("firebase-admin/firestore", () => {
    let autoIds = 0;
    const query = (calls: unknown[]) => ({
        where: (...args: unknown[]) => query([...calls, ["where", ...args]]),
        orderBy: (...args: unknown[]) => query([...calls, ["orderBy", ...args]]),
        select: (...fields: unknown[]) => query([...calls, ["select", ...fields]]),
        startAfter: (start: { id: string }) => query([...calls, ["startAfter", start.id]]),
        limit: (count: number) => query([...calls, ["limit", count]]),
        get: async () => {
            queries.push(calls);
            return { docs: stored.map(({ id, data }) => ({ id, data: () => data })) };
        },
    });
    const collection = (name: string) => ({
        ...query([name]),
        doc: (id?: string) => {
            const docId = id ?? `auto${++autoIds}`;
            return {
                path: `${name}/${docId}`,
                get: async () => ({ id: docId, exists: stored.some((doc) => doc.id === docId) }),
            };
        },
    });
    const batch = () => {
        const pending: unknown[] = [];
        return {
            set: (ref: { path: string }, data: unknown, options?: unknown) =>
                pending.push({ path: ref.path, data, options }),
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
        queries.length = 0;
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
        expect(queries).toEqual([["analyticsUsers", ["orderBy", "lastAt", "desc"]]]);
    });

    it.each([
        { case: "a user", userId: "u1" },
        { case: "the guests", userId: null },
    ])("lists the events of $case, the newest first, with no expiresAt, each with its document", async ({ userId }) => {
        stored.push({ id: "e2", data: event(200, userId) }, { id: "e1", data: event(100, userId) });

        expect(await analyticsStore.listEvents(userId, null, 50)).toEqual([
            { id: "e2", event: event(200, userId) },
            { id: "e1", event: event(100, userId) },
        ]);
        expect(queries).toEqual([
            [
                "analyticsEvents",
                ["where", "userId", "==", userId],
                ["orderBy", "at", "desc"],
                ["select", "name", "payload", "at", "sessionId", "userId", "flags"],
                ["limit", 50],
            ],
        ]);
    });

    it("starts after the event that before names", async () => {
        stored.push({ id: "e2", data: event(200, "u1") });

        await analyticsStore.listEvents("u1", "e2", 50);

        expect(queries).toEqual([
            [
                "analyticsEvents",
                ["where", "userId", "==", "u1"],
                ["orderBy", "at", "desc"],
                ["select", "name", "payload", "at", "sessionId", "userId", "flags"],
                ["startAfter", "e2"],
                ["limit", 50],
            ],
        ]);
    });

    it("lists none, and asks nothing, when the event that before names is no longer kept", async () => {
        expect(await analyticsStore.listEvents("u1", "gone", 50)).toEqual([]);
        expect(queries).toEqual([]);
    });
});
