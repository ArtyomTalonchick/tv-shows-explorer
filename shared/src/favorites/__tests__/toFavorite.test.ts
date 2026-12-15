import type { Show } from "../../shows/showSchema";
import { toFavorite } from "../toFavorite";

describe("toFavorite", () => {
    it("keeps what the favorites list shows, drops the rating and adds the time", () => {
        const show: Show = {
            id: 1,
            name: "Dark",
            genres: ["Drama"],
            rating: 8.8,
            premiered: "2017-12-01",
            ended: "2020-06-27",
            image: "https://static.tvmaze.com/dark.jpg",
            url: "https://www.tvmaze.com/shows/1",
        };
        expect(toFavorite(show, 100)).toEqual({
            id: 1,
            name: "Dark",
            genres: ["Drama"],
            premiered: "2017-12-01",
            ended: "2020-06-27",
            image: "https://static.tvmaze.com/dark.jpg",
            url: "https://www.tvmaze.com/shows/1",
            addedAt: 100,
        });
    });
});
