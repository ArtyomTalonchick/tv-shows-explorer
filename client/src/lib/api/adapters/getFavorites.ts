import { favoriteSchema, type Favorite } from "@tv-shows-explorer/shared";
import { z } from "zod";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

// `GET /api/favorites`: the user's favourites. Sent as the user. Rejects as `requestApi` does: a guest gets a 401.
export const getFavorites = async ({ signal }: ApiOptions): Promise<Favorite[]> => {
    return await requestApi("/favorites", z.array(favoriteSchema), { withSession: true, signal });
};
