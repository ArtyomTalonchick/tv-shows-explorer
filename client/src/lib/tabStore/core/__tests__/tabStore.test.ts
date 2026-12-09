import { z } from "zod";
import { readTabValue } from "../readTabValue";
import { storeTabValue } from "../storeTabValue";

const schema = z.object({ started: z.boolean() });
const FALLBACK = { started: false };

describe("lib/tabStore", () => {
    beforeEach(() => {
        sessionStorage.clear();
        vi.restoreAllMocks();
    });

    it("reads back what was stored, as the schema reads it", () => {
        storeTabValue("session", { started: true });

        expect(readTabValue("session", schema, FALLBACK)).toEqual({ started: true });
    });

    it.each([
        ["nothing is stored", null],
        ["the stored text is not JSON", "{not json"],
        ["the schema refuses the stored value", JSON.stringify({ started: "yes" })],
    ])("reads the fallback when %s", (_case, stored) => {
        if (stored !== null) {
            sessionStorage.setItem("session", stored);
        }

        expect(readTabValue("session", schema, FALLBACK)).toBe(FALLBACK);
    });

    it("reads the fallback when the browser denies the storage", () => {
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
            throw new DOMException("denied", "SecurityError");
        });

        expect(readTabValue("session", schema, FALLBACK)).toBe(FALLBACK);
    });

    it("keeps nothing and throws nothing when the browser denies the storage", () => {
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new DOMException("full", "QuotaExceededError");
        });

        expect(() => storeTabValue("session", { started: true })).not.toThrow();
    });
});
