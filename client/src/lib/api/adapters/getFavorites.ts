import { favoriteSchema, type Favorite } from "@tv-shows-explorer/shared";
import { z } from "zod";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

// `GET /api/favorites`: the user's favourites. Rejects as `requestApi` does: a missing or run-out token is a 401.
export const getFavorites = async ({ accessToken, signal }: ApiOptions): Promise<Favorite[]> => {
    return await requestApi("/favorites", z.array(favoriteSchema), { accessToken, signal });
};
