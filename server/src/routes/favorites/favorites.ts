import { Hono } from "hono";
import { requireUser, type UserEnv } from "~/tasks/session/requireUser";
import { deleteFavoritesById } from "./deleteFavoritesById/deleteFavoritesById";
import { getFavorites } from "./getFavorites/getFavorites";
import { putFavoritesById } from "./putFavoritesById/putFavoritesById";

// `/api/favorites`: the favorites of the signed-in user, named by the access token of `Authorization: Bearer`; 401
// without one. `GET` answers that user's whole list; a change answers only what it changed.
// prettier-ignore
export const favorites = new Hono<UserEnv>()
    .use(requireUser)
    .get("/", getFavorites)
    .put("/:id", ...putFavoritesById)
    .delete("/:id", ...deleteFavoritesById);
