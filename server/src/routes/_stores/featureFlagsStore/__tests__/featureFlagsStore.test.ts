import { featureFlagsStore } from "../featureFlagsStore";

// A fake Firestore document: the data a `get` answers, undefined while there is no document, and the writes of `set`.
const { stored, writes, initializeApp } = vi.hoisted(() => {
    return { stored: { data: undefined as unknown }, writes: [] as unknown[][], initializeApp: vi.fn() };
});

vi.mock("firebase-admin/app", () => {
    return { getApps: () => initializeApp.mock.calls, initializeApp };
});

vi.mock("firebase-admin/firestore", () => {
    const document = {
        get: async () => ({ data: () => stored.data }),
        set: async (...args: unknown[]) => {
            writes.push(args);
        },
    };
    return {
        getFirestore: () => ({ collection: () => ({ doc: () => document }) }),
        FieldValue: { delete: () => "<delete>" },
    };
});

describe("featureFlagsStore", () => {
    afterEach(() => {
        stored.data = undefined;
        writes.length = 0;
    });

    it("gives the defaults when the document is not there", async () => {
        expect(await featureFlagsStore.read()).toEqual({ showCard: "poster", signUp: true, announcement: null });
    });

    it("reads the stored values, a missing flag as its default", async () => {
        stored.data = { signUp: false, announcement: "Maintenance on Sunday" };

        expect(await featureFlagsStore.read()).toEqual({
            showCard: "poster",
            signUp: false,
            announcement: "Maintenance on Sunday",
        });
    });

    it("fails rather than answer the defaults when the document fails the schema", async () => {
        stored.data = { signUp: false, showCard: "grid" };

        await expect(featureFlagsStore.read()).rejects.toThrow();
    });

    it("writes the value of one flag, merged into the document", async () => {
        await featureFlagsStore.set("announcement", "Maintenance on Sunday");

        expect(writes).toEqual([[{ announcement: "Maintenance on Sunday" }, { merge: true }]]);
    });

    it("removes the value of one flag on a reset", async () => {
        await featureFlagsStore.reset("signUp");

        expect(writes).toEqual([[{ signUp: "<delete>" }, { merge: true }]]);
    });
});
