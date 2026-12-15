// A poster of the wall: its key in the list and the address of its picture.
export type WallPoster = { key: string; src: string };

type ListWallPostersParams = {
    // The address the paths of the posters are under.
    base: string;
    paths: string[];
    // How many times each poster repeats, in a row.
    copies: number;
};

// Each poster repeated `copies` times, so a few posters fill the screen.
export const listWallPosters = ({ base, paths, copies }: ListWallPostersParams): WallPoster[] => {
    return paths.flatMap((path, i) =>
        Array.from({ length: copies }, (_, copy) => ({ key: `${copy}-${i}`, src: `${base}/${path}.jpg` })),
    );
};
