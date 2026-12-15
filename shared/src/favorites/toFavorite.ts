import type { Show } from "../shows/showSchema";
import type { Favorite } from "./favoriteSchema";

// The favorite of a show added at `addedAt`: the fields the favorites list shows, with no rating. The server keeps it;
// the client shows it until the server answers its own.
export const toFavorite = (
    { id, name, genres, premiered, ended, image, url }: Omit<Show, "rating">,
    addedAt: number,
): Favorite => {
    return { id, name, genres, premiered, ended, image, url, addedAt };
};
