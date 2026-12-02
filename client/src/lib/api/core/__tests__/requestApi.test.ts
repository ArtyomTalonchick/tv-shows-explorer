import { z } from "zod";
import { requestApi } from "../requestApi";

describe("requestApi", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("asks the path on the app's server and returns the answer as its schema reads it", async () => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: 1, extra: "dropped" })));
        vi.stubGlobal("fetch", fetchMock);
        const { signal } = new AbortController();

        await expect(requestApi("/items/1", z.object({ id: z.number() }), { signal })).resolves.toEqual({ id: 1 });
        expect(fetchMock).toHaveBeenCalledExactlyOnceWith("/api/items/1", { signal });
    });
});
