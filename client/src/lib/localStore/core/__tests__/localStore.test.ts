import { z } from "zod";
import { readStoredValue } from "../readStoredValue";
import { storeValue } from "../storeValue";

const schema = z.object({ signUp: z.boolean() });
const FALLBACK = { signUp: true };

describe("lib/localStore", () => {
    beforeEach(() => {
        localStorage.clear();
        vi.restoreAllMocks();
    });

    it("reads back what was stored, as the schema reads it", () => {
        storeValue("flags", { signUp: false });

        expect(readStoredValue("flags", schema, FALLBACK)).toEqual({ signUp: false });
    });

    it.each([
        ["nothing is stored", null],
        ["the stored text is not JSON", "{not json"],
        ["the schema refuses the stored value", JSON.stringify({ signUp: "yes" })],
    ])("reads the fallback when %s", (_case, stored) => {
        if (stored !== null) {
            localStorage.setItem("flags", stored);
        }

        expect(readStoredValue("flags", schema, FALLBACK)).toBe(FALLBACK);
    });

    it("reads the fallback when the browser denies the storage", () => {
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
            throw new DOMException("denied", "SecurityError");
        });

        expect(readStoredValue("flags", schema, FALLBACK)).toBe(FALLBACK);
    });

    it("keeps nothing and throws nothing when the browser denies the storage", () => {
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new DOMException("full", "QuotaExceededError");
        });

        expect(() => storeValue("flags", { signUp: false })).not.toThrow();
    });
});
