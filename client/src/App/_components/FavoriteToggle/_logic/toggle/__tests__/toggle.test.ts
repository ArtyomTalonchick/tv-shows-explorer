import type { Favorite, SessionResponse } from "@tv-shows-explorer/shared";
import { trackEvent } from "~/lib/activity";
import { toaster } from "~/ui-kit/toast/toaster";
import { getFavoriteById, getFavorites } from "~/stores/favoritesStore";
import { favoritesStore } from "~/stores/favoritesStore/favoritesStore";
import { NO_SESSION, sessionStore } from "~/stores/sessionStore/sessionStore";
import { toggle } from "../toggle";

vi.mock("~/lib/activity", async (importOriginal) => ({
    ...(await importOriginal<typeof import("~/lib/activity")>()),
    trackEvent: vi.fn(),
}));

const DARK: Favorite = {
    id: 17861,
    name: "Dark",
    genres: ["Drama"],
    premiered: "2017-12-01",
    ended: "2020-06-27",
    image: null,
    url: "https://www.tvmaze.com/shows/17861/dark",
    addedAt: 1763300000000,
};

const SESSION: SessionResponse = {
    accessToken: "access",
    refreshToken: "refresh",
    user: { id: "u1", email: "anna@example.com" },
};

const respond = (body: unknown, status = 200) =>
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

// The options of the last toast: its action and its look.
const lastToast = () => vi.mocked(toaster.create).mock.lastCall?.[0];

describe("toggle", () => {
    beforeEach(() => {
        favoritesStore.setState({ favorites: [] });
        sessionStore.setState(SESSION);
        vi.spyOn(toaster, "create").mockReturnValue("toast");
        vi.mocked(trackEvent).mockClear();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it("adds a show at once, and says so", async () => {
        vi.stubGlobal("fetch", respond(DARK));

        const press = toggle(DARK);

        expect(getFavorites()).toHaveLength(1);
        expect(lastToast()).toMatchObject({ meta: { icon: "bookmark", tone: "accent" }, action: undefined });
        await press;
        expect(toaster.create).toHaveBeenCalledTimes(1);
        expect(trackEvent).not.toHaveBeenCalled();
    });

    it("removes a show at once, and says so with no Undo", async () => {
        favoritesStore.setState({ favorites: [DARK] });
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 204 })));

        await toggle(DARK);

        expect(getFavoriteById(DARK.id)).toBeNull();
        expect(lastToast()).toMatchObject({ meta: { icon: "bookmark", tone: "muted" }, action: undefined });
    });

    it("in the open list, says nothing on success", async () => {
        favoritesStore.setState({ favorites: [DARK] });
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 204 })));

        await toggle(DARK, "list");

        expect(toaster.create).not.toHaveBeenCalled();
    });

    it("in the open list, says so when the request fails", async () => {
        favoritesStore.setState({ favorites: [DARK] });
        vi.stubGlobal("fetch", respond({ error: "busy" }, 502));

        await toggle(DARK, "list");

        expect(getFavorites()).toEqual([DARK]);
        expect(lastToast()).toMatchObject({ type: "error", meta: { icon: "alert" } });
        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("errorShown", { error: "favoriteNotRemoved" });
    });

    it("says so when the request fails, once the bookmark is back", async () => {
        favoritesStore.setState({ favorites: [DARK] });
        vi.stubGlobal("fetch", respond({ error: "busy" }, 502));

        await toggle(DARK);

        expect(getFavorites()).toEqual([DARK]);
        expect(lastToast()).toMatchObject({ type: "error", meta: { icon: "alert" } });
        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("errorShown", { error: "favoriteNotRemoved" });
    });

    it("reports a show that was not added", async () => {
        vi.stubGlobal("fetch", respond({ error: "busy" }, 502));

        await toggle(DARK);

        expect(getFavorites()).toEqual([]);
        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("errorShown", { error: "favoriteNotAdded" });
    });

    it("sends nothing for a guest, and offers to sign in", async () => {
        sessionStore.setState(NO_SESSION);
        const fetchMock = vi.fn();
        vi.stubGlobal("fetch", fetchMock);

        await toggle(DARK);

        expect(fetchMock).not.toHaveBeenCalled();
        expect(getFavorites()).toEqual([]);
        expect(toaster.create).toHaveBeenCalledTimes(1);
        expect(lastToast()).toMatchObject({
            type: "info",
            action: undefined,
            meta: { icon: "bookmark", tone: "muted", link: { label: "Sign in", to: "/sign-in", state: DARK } },
        });
    });
});
