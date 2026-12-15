import { useMemo } from "react";
import { listWallPosters, type WallPoster } from "./_utils/listWallPosters";

const POSTER = "https://static.tvmaze.com/uploads/images/medium_portrait";
const POSTER_PATHS = [
    "501/1253519",
    "504/1262352",
    "548/1371406",
    "211/528026",
    "490/1226764",
    "563/1409008",
    "629/1574642",
    "543/1358056",
];
// The wall behind the hero repeats the posters to fill the screen.
const WALL_COPIES = 4;

type UsePresenterResult = {
    // The posters of the wall.
    posters: WallPoster[];
};

export const usePresenter = (): UsePresenterResult => {
    const posters = useMemo(() => listWallPosters({ base: POSTER, paths: POSTER_PATHS, copies: WALL_COPIES }), []);

    return { posters };
};
