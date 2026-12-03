import { z } from "zod";
import { getFlags } from "../getFlags";

const FLAGS = { showCard: "backdrop", signUp: false, announcement: "Maintenance tonight" };

const respond = (body: unknown, status = 200) =>
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

describe("getFlags", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks the server for the flags with the signal and no token", async () => {
        const fetchMock = respond(FLAGS);
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        const result = await getFlags({ signal });

        expect(result).toEqual(FLAGS);
        expect(fetchMock).toHaveBeenCalledWith("/api/flags", { signal });
    });

    it("reads a missing flag as its default", async () => {
        vi.stubGlobal("fetch", respond({ signUp: false }));

        const result = await getFlags({});

        expect(result).toEqual({ showCard: "poster", signUp: false, announcement: null });
    });

    it("rejects a value of the wrong kind", async () => {
        vi.stubGlobal("fetch", respond({ showCard: "grid" }));

        await expect(getFlags({})).rejects.toBeInstanceOf(z.ZodError);
    });

    it("rejects when the request fails", async () => {
        vi.stubGlobal("fetch", respond({ error: "Firestore did not answer" }, 500));

        await expect(getFlags({})).rejects.toThrow("500");
    });
});
