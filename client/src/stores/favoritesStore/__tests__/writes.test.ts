import type { Favorite } from "@tv-shows-explorer/shared";
import { favoritesStore } from "../favoritesStore";
import { getFavorites, getRemoved } from "../reads";
import {
    addFavoriteInStore,
    clearRemovedInStore,
    forgetRemovedInStore,
    rememberRemovedInStore,
    removeFavoriteInStore,
    setFavoritesInStore,
} from "../writes";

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

const ids = (): number[] => getFavorites().map(({ id }) => id);

describe("favoritesStore writes", () => {
    beforeEach(() => {
        favoritesStore.setState({ favorites: [favorite(3, 300), favorite(1, 100)], removed: [favorite(1, 100)] });
    });

    it("sets the favorites", () => {
        setFavoritesInStore([favorite(2, 200)]);

        expect(getFavorites()).toEqual([favorite(2, 200)]);
    });

    it("remembers a removed favorite, replacing the one with its id", () => {
        rememberRemovedInStore(favorite(2, 200));
        rememberRemovedInStore(favorite(1, 150));

        expect(getRemoved()).toEqual([favorite(2, 200), favorite(1, 150)]);
    });

    it("forgets a removed favorite by its id, and changes nothing for a missing one", () => {
        forgetRemovedInStore(9);
        forgetRemovedInStore(1);

        expect(getRemoved()).toEqual([]);
    });

    it("clears the removed favorites", () => {
        clearRemovedInStore();

        expect(getRemoved()).toEqual([]);
    });

    it.each([
        ["a new one at the top", favorite(4, 400), [4, 3, 1]],
        ["one put back with its old addedAt in its place", favorite(2, 200), [3, 2, 1]],
        ["the oldest at the end", favorite(0, 50), [3, 1, 0]],
    ])("adds %s, keeping the newest first", (_, added, expected) => {
        addFavoriteInStore(added);

        expect(ids()).toEqual(expected);
    });

    it("replaces a favorite added again with the same id, not adding it twice", () => {
        addFavoriteInStore(favorite(1, 100));

        expect(getFavorites()).toEqual([favorite(3, 300), favorite(1, 100)]);
    });

    it("removes a favorite by its id, and changes nothing for a missing one", () => {
        removeFavoriteInStore(3);
        removeFavoriteInStore(9);

        expect(ids()).toEqual([1]);
    });
});
