import { listWallPosters } from "../listWallPosters";

describe("listWallPosters", () => {
    it("repeats each poster, with a key of its own for every copy", () => {
        expect(listWallPosters({ base: "https://posters", paths: ["1", "2"], copies: 2 })).toEqual([
            { key: "0-0", src: "https://posters/1.jpg" },
            { key: "1-0", src: "https://posters/1.jpg" },
            { key: "0-1", src: "https://posters/2.jpg" },
            { key: "1-1", src: "https://posters/2.jpg" },
        ]);
    });
});
