import { renderHook } from "@testing-library/react";
import type { ShowsPage } from "@tv-shows-explorer/shared";
import { searchStore } from "~/stores/searchStore/searchStore";
import { clearSearch } from "~/tasks/search/clearSearch";
import { usePresenter } from "../usePresenter";

const pageOf = (found: number, genres = [{ genre: "Drama", count: found }]): ShowsPage => ({
    shows: [],
    genres,
    found,
    genre: null,
    total: found,
    page: 1,
    perPage: 3,
});

const FOUND = { query: "dark", data: pageOf(3), failed: false };

describe("SearchResults usePresenter", () => {
    beforeEach(() => {
        clearSearch();
    });

    it("shows only the idle message for an empty field", () => {
        const { result } = renderHook(() => usePresenter());

        expect(result.current).toMatchObject({ status: "idle", hasHead: false, hasList: false, isBusy: false });
    });

    it("shows the heading, the chips and the list of the found shows", () => {
        searchStore.setState({ value: "dark", query: "dark", answer: FOUND });

        const { result } = renderHook(() => usePresenter());

        expect(result.current).toMatchObject({ hasHead: true, hasGenres: true, hasList: true, isBusy: false });
    });

    it("hides the chips when no found show has a genre", () => {
        searchStore.setState({ value: "dark", query: "dark", answer: { ...FOUND, data: pageOf(3, []) } });

        const { result } = renderHook(() => usePresenter());

        expect(result.current).toMatchObject({ hasGenres: false, hasList: true });
    });

    it.each([
        ["typing has not stopped", { value: "dark s" }],
        ["the request is on its way", { isLoading: true }],
    ])("keeps the found shows busy while %s", (_, state) => {
        searchStore.setState({ value: "dark", query: "dark", answer: FOUND, ...state });

        const { result } = renderHook(() => usePresenter());

        expect(result.current).toMatchObject({ hasList: true, isBusy: true });
    });

    it("shows the loading, empty and error states with the heading", () => {
        searchStore.setState({ value: "dark", query: "dark", isLoading: true });
        expect(renderHook(() => usePresenter()).result.current).toMatchObject({ status: "loading", hasHead: true });

        searchStore.setState({ isLoading: false, answer: { ...FOUND, data: pageOf(0) } });
        expect(renderHook(() => usePresenter()).result.current).toMatchObject({ status: "empty", hasList: false });

        searchStore.setState({ answer: { query: "dark", data: null, failed: true } });
        expect(renderHook(() => usePresenter()).result.current).toMatchObject({ status: "error", hasList: false });
    });
});
