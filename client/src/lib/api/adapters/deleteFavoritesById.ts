import { z } from "zod";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type DeleteFavoritesByIdParams = ApiOptions & {
    id: number;
};

// `DELETE /api/favorites/:id`: removes the show from the user's favourites; the answer has no body. Sent as the user.
// Rejects as `requestApi` does: a guest gets a 401.
export const deleteFavoritesById = async ({ id, signal }: DeleteFavoritesByIdParams): Promise<void> => {
    await requestApi(`/favorites/${id}`, z.undefined(), { method: "DELETE", withSession: true, signal });
};
