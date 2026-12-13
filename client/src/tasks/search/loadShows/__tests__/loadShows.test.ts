import { HttpError, type ShowsPage } from "@tv-shows-explorer/shared";
import { trackEvent } from "~/lib/activity";
import { getShows } from "~/lib/api";
import { getFeatureFlag, loadFeatureFlags } from "~/lib/featureFlags";
import { forgetSearchInStore, getAnswer, getIsLoading, getAskedPage } from "~/stores/searchStore";
import { searchStore } from "~/stores/searchStore/searchStore";
import { clearSearch } from "~/tasks/search/clearSearch";
import { loadShows } from "../loadShows";

vi.mock("~/lib/activity", () => ({ trackEvent: vi.fn() }));
vi.mock("~/lib/api", () => ({ getShows: vi.fn() }));
vi.mock("~/lib/featureFlags", () => ({ getFeatureFlag: vi.fn(), loadFeatureFlags: vi.fn() }));

const pageOf = (found: number): ShowsPage => ({
    shows: [],
    genres: [],
    found,
    genre: null,
    total: found,
    page: 1,
    perPage: 3,
});

// A request that answers when the test says so.
const deferred = () => {
    const callbacks: { resolve: (data: ShowsPage) => void; reject: (error: Error) => void } = {
        resolve: () => {},
        reject: () => {},
    };
    const promise = new Promise<ShowsPage>((resolve, reject) => {
        callbacks.resolve = resolve;
        callbacks.reject = reject;
    });
    return { promise, ...callbacks };
};

describe("loadShows", () => {
    beforeEach(() => {
        clearSearch();
        searchStore.setState({ value: "dark", query: "dark", genre: "Drama", page: 2 });
        vi.mocked(getShows).mockReset();
        vi.mocked(trackEvent).mockClear();
        vi.mocked(getFeatureFlag).mockReturnValue("poster");
        vi.mocked(loadFeatureFlags).mockResolvedValue();
    });

    it("asks for the query, the genre and the page of the store, and keeps the answer", async () => {
        vi.mocked(getShows).mockResolvedValue(pageOf(4));

        await loadShows();

        expect(getShows).toHaveBeenCalledWith({
            query: "dark",
            genre: "Drama",
            page: 2,
            perPage: 3,
            signal: expect.any(AbortSignal),
        });
        expect(searchStore.getState()).toMatchObject({
            request: null,
            isLoading: false,
            answer: { query: "dark", data: pageOf(4), failed: false },
        });
    });

    it("asks for a page as long as the backdrop cards fill", async () => {
        vi.mocked(getFeatureFlag).mockReturnValue("backdrop");
        vi.mocked(getShows).mockResolvedValue(pageOf(4));

        await loadShows();

        expect(getShows).toHaveBeenCalledWith(expect.objectContaining({ perPage: 4 }));
    });

    it("waits for the flags before it asks, and takes the page size of their answer", async () => {
        const flags = { resolve: () => {} };
        vi.mocked(loadFeatureFlags).mockReturnValue(
            new Promise<void>((resolve) => {
                flags.resolve = resolve;
            }),
        );
        vi.mocked(getShows).mockResolvedValue(pageOf(4));

        const load = loadShows();
        await Promise.resolve();
        expect(getShows).not.toHaveBeenCalled();
        vi.mocked(getFeatureFlag).mockReturnValue("backdrop");
        flags.resolve();
        await load;

        expect(getShows).toHaveBeenCalledWith(expect.objectContaining({ perPage: 4 }));
    });

    it("hands a found answer to present, which puts it into the store", async () => {
        vi.mocked(getShows).mockResolvedValue(pageOf(4));
        const present = vi.fn(async (show: () => void) => {
            expect(getAnswer()).toBeNull();
            show();
        });

        const loaded = await loadShows({ present });

        expect(present).toHaveBeenCalledOnce();
        expect(getAnswer()).toEqual({ query: "dark", data: pageOf(4), failed: false });
        expect(loaded).toEqual({ data: pageOf(4), failure: null });
    });

    it("tracks the shown answer once it is on screen", async () => {
        vi.mocked(getShows).mockResolvedValue({ ...pageOf(7), genre: "Drama", total: 5, page: 2 });
        const present = vi.fn(async (show: () => void) => {
            expect(trackEvent).not.toHaveBeenCalled();
            show();
        });

        await loadShows({ present });

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("showsShown", {
            query: "dark",
            genre: "Drama",
            page: 2,
            found: 5,
        });
    });

    it("drops the answer when a later call started before present ran it", async () => {
        vi.mocked(getShows).mockResolvedValueOnce(pageOf(4)).mockReturnValueOnce(deferred().promise);
        const present = async (show: () => void): Promise<void> => {
            void loadShows();
            show();
        };

        const loaded = await loadShows({ present });

        expect(searchStore.getState()).toMatchObject({ isLoading: true, answer: null });
        expect(loaded).toBeNull();
        expect(trackEvent).not.toHaveBeenCalled();
    });

    it("keeps a failure as a failed answer, without rejecting", async () => {
        vi.mocked(getShows).mockRejectedValue(new HttpError(502));

        const loaded = await loadShows();

        expect(getAnswer()).toEqual({ query: "dark", data: null, failed: true });
        expect(loaded).toEqual({ data: null, failure: "tvmaze" });
        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("errorShown", { error: "showsNotLoaded", reason: "tvmaze" });
    });

    it("keeps found shows while it loads, but not an empty or a failed answer", () => {
        const pending = deferred();
        vi.mocked(getShows).mockReturnValue(pending.promise);
        const found = { query: "dar", data: pageOf(2), failed: false };

        searchStore.setState({ answer: found });
        void loadShows();
        expect(getAnswer()).toBe(found);
        expect(getIsLoading()).toBe(true);

        searchStore.setState({ answer: { query: "dar", data: pageOf(0), failed: false } });
        void loadShows();
        expect(getAnswer()).toBeNull();
    });

    it("hands the drop of a failed answer to present, and sends the request without waiting for it", async () => {
        vi.mocked(getShows).mockReturnValue(deferred().promise);
        const failed = { query: "dark", data: null, failed: true };
        searchStore.setState({ answer: failed });
        const changes: (() => void)[] = [];
        const present = async (change: () => void): Promise<void> => {
            changes.push(change);
        };

        void loadShows({ present });

        await vi.waitFor(() => expect(getShows).toHaveBeenCalledOnce());
        expect(getAnswer()).toBe(failed);
        changes[0]?.();
        expect(getAnswer()).toBeNull();
    });

    it("cancels the request on its way, and drops its answer: the latest call wins", async () => {
        const first = deferred();
        const second = deferred();
        vi.mocked(getShows).mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);

        const firstLoad = loadShows();
        await vi.waitFor(() => expect(getShows).toHaveBeenCalledOnce());
        const firstSignal = vi.mocked(getShows).mock.calls[0]?.[0].signal;
        searchStore.setState({ page: 3 });
        const secondLoad = loadShows();

        expect(firstSignal?.aborted).toBe(true);
        second.resolve({ ...pageOf(4), page: 3 });
        first.resolve(pageOf(4));
        await Promise.all([firstLoad, secondLoad]);

        expect(getAnswer()?.data?.page).toBe(3);
    });

    it("drops the answer when the search was forgotten meanwhile", async () => {
        const pending = deferred();
        vi.mocked(getShows).mockReturnValue(pending.promise);

        const load = loadShows();
        forgetSearchInStore();
        pending.resolve(pageOf(4));
        await load;

        expect(getAnswer()).toBeNull();
    });
    it("on keepShown, keeps the found shows on a failure, brings back their genre and page, and rejects", async () => {
        const shown = { query: "dark", data: { ...pageOf(4), genre: "Comedy", page: 1 }, failed: false };
        searchStore.setState({ answer: shown });
        vi.mocked(getShows).mockRejectedValue(new Error("502"));

        await expect(loadShows({ onFailure: "keepShown" })).rejects.toThrow("502");

        expect(searchStore.getState()).toMatchObject({ request: null, genre: "Comedy", page: 1, answer: shown });
    });

    it("on keepShown, brings the found shows back through present", async () => {
        const shown = { query: "dark", data: { ...pageOf(4), genre: "Comedy", page: 1 }, failed: false };
        searchStore.setState({ answer: shown, genre: "Drama" });
        vi.mocked(getShows).mockRejectedValue(new Error("502"));
        const present = vi.fn(async (change: () => void) => {
            expect(getAskedPage()).toBe(2);
            change();
        });

        await expect(loadShows({ onFailure: "keepShown", present })).rejects.toThrow("502");

        expect(present).toHaveBeenCalledOnce();
        expect(searchStore.getState()).toMatchObject({ genre: "Comedy", page: 1 });
    });

    it("hands a failure to present, which puts it into the store", async () => {
        vi.mocked(getShows).mockRejectedValue(new Error("502"));
        const present = vi.fn(async (change: () => void) => {
            expect(getAnswer()).toBeNull();
            change();
        });

        await loadShows({ present });

        expect(present).toHaveBeenCalledOnce();
        expect(getAnswer()).toEqual({ query: "dark", data: null, failed: true });
    });

    it("on keepShown, shows a failure with Retry when no found shows are on screen", async () => {
        vi.mocked(getShows).mockRejectedValue(new Error("502"));

        await loadShows({ onFailure: "keepShown" });

        expect(getAnswer()).toEqual({ query: "dark", data: null, failed: true });
    });

    it("on keepShown, neither rolls back nor rejects for a request a later call cancelled", async () => {
        const first = deferred();
        const second = deferred();
        vi.mocked(getShows).mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
        searchStore.setState({ answer: { query: "dark", data: pageOf(4), failed: false } });

        const firstLoad = loadShows({ onFailure: "keepShown" });
        searchStore.setState({ page: 3 });
        const secondLoad = loadShows({ onFailure: "keepShown" });
        first.reject(new Error("aborted"));

        await expect(firstLoad).resolves.toBeNull();
        expect(getAskedPage()).toBe(3);
        second.resolve({ ...pageOf(4), page: 3 });
        await secondLoad;
    });

    describe("a late answer", () => {
        const kept = { query: "dar", data: pageOf(2), failed: false };

        beforeEach(() => {
            vi.useFakeTimers();
            searchStore.setState({ answer: kept });
        });

        afterEach(() => {
            vi.useRealTimers();
        });

        it("turns the found shows of another query into the loading state", async () => {
            vi.mocked(getShows).mockReturnValue(deferred().promise);

            void loadShows();
            await vi.advanceTimersByTimeAsync(199);
            expect(getAnswer()).toBe(kept);
            await vi.advanceTimersByTimeAsync(1);

            expect(getAnswer()).toBeNull();
        });

        it("hands the skeletons to present, which puts them into the store", async () => {
            vi.mocked(getShows).mockReturnValue(deferred().promise);
            const present = vi.fn(async (change: () => void) => {
                expect(getAnswer()).toBe(kept);
                change();
            });

            void loadShows({ present });
            await vi.advanceTimersByTimeAsync(200);

            expect(present).toHaveBeenCalledOnce();
            expect(getAnswer()).toBeNull();
        });

        it("marks a late answer without present when no found shows are on screen", async () => {
            searchStore.setState({ answer: null });
            vi.mocked(getShows).mockReturnValue(deferred().promise);
            const present = vi.fn(async (change: () => void) => {
                change();
            });

            void loadShows({ present });
            await vi.advanceTimersByTimeAsync(200);

            expect(present).not.toHaveBeenCalled();
            expect(searchStore.getState()).toMatchObject({ isLoading: true, answer: null });
        });

        it("shows no skeletons when a later call started before present ran them", async () => {
            vi.mocked(getShows).mockReturnValue(deferred().promise);
            const present = async (change: () => void): Promise<void> => {
                void loadShows();
                change();
            };

            void loadShows({ present });
            await vi.advanceTimersByTimeAsync(200);

            expect(searchStore.getState()).toMatchObject({ isLate: false, answer: kept });
        });

        it("is not marked once the answer is here, even while present still waits to show it", async () => {
            vi.mocked(getShows).mockResolvedValue(pageOf(4));
            const shown = deferred();
            const present = async (show: () => void): Promise<void> => {
                await shown.promise;
                show();
            };

            const load = loadShows({ present });
            await vi.advanceTimersByTimeAsync(300);
            expect(getAnswer()).toBe(kept);
            shown.resolve(pageOf(4));
            await load;

            expect(getAnswer()).toEqual({ query: "dark", data: pageOf(4), failed: false });
        });

        it("on markLate atOnce, puts the found shows of the query under skeletons as it starts, not through present", async () => {
            const shown = { query: "dark", data: pageOf(4), failed: false };
            searchStore.setState({ answer: shown });
            vi.mocked(getShows).mockReturnValue(deferred().promise);
            const present = vi.fn(async (change: () => void) => {
                change();
            });

            void loadShows({ markLate: "atOnce", present });
            expect(searchStore.getState()).toMatchObject({ answer: shown, isLoading: true, isLate: true });
            await vi.advanceTimersByTimeAsync(300);

            expect(present).not.toHaveBeenCalled();
        });

        it("keeps the found shows of the query under skeletons, and brings them back if the genre fails", async () => {
            const shown = { query: "dark", data: { ...pageOf(4), genre: "Comedy", page: 1 }, failed: false };
            searchStore.setState({ answer: shown });
            const pending = deferred();
            vi.mocked(getShows).mockReturnValue(pending.promise);

            const load = loadShows({ onFailure: "keepShown" });
            await vi.advanceTimersByTimeAsync(200);
            expect(searchStore.getState()).toMatchObject({ answer: shown, isLate: true });
            pending.reject(new Error("502"));

            await expect(load).rejects.toThrow("502");
            expect(searchStore.getState()).toMatchObject({ answer: shown, isLate: false, genre: "Comedy", page: 1 });
        });
    });
});
