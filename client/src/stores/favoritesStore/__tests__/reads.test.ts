import type { Favorite } from "@tv-shows-explorer/shared";
import { renderHook } from "@testing-library/react";
import { favoritesStore } from "../favoritesStore";
import {
    getFavoriteById,
    getFavoritesCount,
    getRemovedById,
    getRemovedCount,
    useFavoriteById,
    useFavoritesCount,
} from "../reads";

const favorite = (id: number, addedAt: number): Favorite => ({
    id,
    name: `Show ${id}`,
    genres: [],
    premiered: null,
    ended: null,
    image: null,
    url: `https://www.tvmaze.com/shows/${id}`,
    addedAt,
});

describe("favoritesStore reads", () => {
    beforeEach(() => {
        favoritesStore.setState({ favorites: [favorite(3, 300), favorite(1, 100)], removed: [favorite(1, 100)] });
    });

    it("finds a favorite by its id, and answers null for a show that is not one", () => {
        expect(getFavoriteById(1)).toEqual(favorite(1, 100));
        expect(getFavoriteById(9)).toBeNull();
    });

    it("finds a removed favorite by its id, and answers null for a show not removed", () => {
        expect(getRemovedById(1)).toEqual(favorite(1, 100));
        expect(getRemovedById(9)).toBeNull();
    });

    it("counts the favorites and the removed ones", () => {
        expect(getFavoritesCount()).toBe(2);
        expect(getRemovedCount()).toBe(1);
    });

    it("gives the hooks the same reading as the functions", () => {
        expect(renderHook(() => useFavoritesCount()).result.current).toBe(2);
        expect(renderHook(() => useFavoriteById(3)).result.current).toEqual(favorite(3, 300));
    });
});
