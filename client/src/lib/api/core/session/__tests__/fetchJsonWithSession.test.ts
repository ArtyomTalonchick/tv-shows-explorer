import { HttpError } from "@tv-shows-explorer/shared";
import { z } from "zod";
import { configureApiSession } from "../configureApiSession";
import { fetchJsonWithSession } from "../fetchJsonWithSession";

// The session the tests give `lib/api`: the token of the moment, and a refresh that brings `refreshed` (or nothing).
const session = { token: null as string | null, refreshed: null as string | null };
const refreshSession = vi.fn(async (): Promise<void> => {
    await Promise.resolve();
    session.token = session.refreshed;
});

// The server: 401 to the old token, `{ ok: true }` to any other one.
const answerByToken = async (_url: string, init: RequestInit): Promise<Response> => {
    await Promise.resolve();
    if (new Headers(init.headers).get("Authorization") === "Bearer old-access") {
        return new Response(JSON.stringify({}), { status: 401 });
    }
    return new Response(JSON.stringify({ ok: true }));
};

const OK_SCHEMA = z.object({ ok: z.boolean() });

const askItems = (): Promise<z.output<typeof OK_SCHEMA>> => fetchJsonWithSession("/api/items", OK_SCHEMA);

// The `Authorization` header of each request the mock was called with.
const sentTokens = (fetchMock: ReturnType<typeof vi.fn>): (string | null)[] =>
    fetchMock.mock.calls.map(([, init]) => new Headers((init as RequestInit).headers).get("Authorization"));

describe("fetchJsonWithSession", () => {
    beforeEach(() => {
        session.token = "old-access";
        session.refreshed = "new-access";
        refreshSession.mockClear();
        configureApiSession({ getAccessToken: () => session.token, refreshSession });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("sends the request with the access token of the moment", async () => {
        session.token = "access";
        const fetchMock = vi.fn(answerByToken);
        vi.stubGlobal("fetch", fetchMock);

        expect(await askItems()).toEqual({ ok: true });
        expect(sentTokens(fetchMock)).toEqual(["Bearer access"]);
        expect(refreshSession).not.toHaveBeenCalled();
    });

    it("refreshes the session once on a 401 and sends the request again with the new token", async () => {
        const fetchMock = vi.fn(answerByToken);
        vi.stubGlobal("fetch", fetchMock);

        expect(await askItems()).toEqual({ ok: true });
        expect(sentTokens(fetchMock)).toEqual(["Bearer old-access", "Bearer new-access"]);
        expect(refreshSession).toHaveBeenCalledOnce();
    });

    it("sends one refresh for requests answered 401 at once", async () => {
        const fetchMock = vi.fn(answerByToken);
        vi.stubGlobal("fetch", fetchMock);

        expect(await Promise.all([askItems(), askItems()])).toEqual([{ ok: true }, { ok: true }]);
        expect(sentTokens(fetchMock)).toEqual([
            "Bearer old-access",
            "Bearer old-access",
            "Bearer new-access",
            "Bearer new-access",
        ]);
        expect(refreshSession).toHaveBeenCalledOnce();
    });

    it("sends the request again with no refresh when the token has changed meanwhile", async () => {
        const fetchMock = vi.fn(async (url: string, init: RequestInit): Promise<Response> => {
            const answer = answerByToken(url, init);
            session.token = "new-access";
            return await answer;
        });
        vi.stubGlobal("fetch", fetchMock);

        expect(await askItems()).toEqual({ ok: true });
        expect(sentTokens(fetchMock)).toEqual(["Bearer old-access", "Bearer new-access"]);
        expect(refreshSession).not.toHaveBeenCalled();
    });

    it.each([
        ["the refresh brings no token: refused, or the user signed out", null],
        ["the refresh fails and keeps the old token", "old-access"],
    ])("leaves the 401 to the caller when %s", async (_case, refreshed) => {
        session.refreshed = refreshed;
        const fetchMock = vi.fn(answerByToken);
        vi.stubGlobal("fetch", fetchMock);

        await expect(askItems()).rejects.toEqual(new HttpError(401));
        expect(fetchMock).toHaveBeenCalledOnce();
    });

    it("leaves the 401 to the caller when the refresh rejects", async () => {
        refreshSession.mockRejectedValueOnce(new TypeError("offline"));
        const fetchMock = vi.fn(answerByToken);
        vi.stubGlobal("fetch", fetchMock);

        await expect(askItems()).rejects.toEqual(new HttpError(401));
        expect(fetchMock).toHaveBeenCalledOnce();
    });

    it("rejects any other error at once, with no refresh", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => new Response(null, { status: 502 })),
        );

        await expect(askItems()).rejects.toEqual(new HttpError(502));
        expect(refreshSession).not.toHaveBeenCalled();
    });
});
