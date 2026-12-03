import { favoriteSchema, type AddFavoriteBody, type Favorite } from "@tv-shows-explorer/shared";
import type { ApiOptions } from "../core/ApiOptions";
import { requestApi } from "../core/requestApi";

type PutFavoritesByIdParams = AddFavoriteBody &
    ApiOptions & {
        id: number;
    };

// `PUT /api/favorites/:id`: adds the show to the user's favourites at `addedAt`, and answers the added favourite.
// Sent as the user. Rejects as `requestApi` does: a guest gets a 401.
export const putFavoritesById = async ({ id, addedAt, signal }: PutFavoritesByIdParams): Promise<Favorite> => {
    const body: AddFavoriteBody = { addedAt };

    return await requestApi(`/favorites/${id}`, favoriteSchema, { method: "PUT", body, withSession: true, signal });
};
