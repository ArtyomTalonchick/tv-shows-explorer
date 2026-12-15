import { pendingFavoriteSchema, type PendingFavorite } from "./pendingFavoriteSchema";

// The show a guest bookmarked, from the history state of the toast's «Sign in» link, or `null` when the state holds
// none: a page opened another way, or a state of another shape, as history keeps anything it is given.
export const toPendingFavorite = (state: unknown): PendingFavorite | null => {
    const parsed = pendingFavoriteSchema.safeParse(state);
    return parsed.success ? parsed.data : null;
};
