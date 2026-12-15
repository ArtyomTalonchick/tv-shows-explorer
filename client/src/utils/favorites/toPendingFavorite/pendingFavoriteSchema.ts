import type { z } from "zod";
import { showSchema } from "@tv-shows-explorer/shared";

// A show a guest bookmarked before signing in, kept in the history state: the show without its rating.
export const pendingFavoriteSchema = showSchema.omit({ rating: true });

export type PendingFavorite = z.infer<typeof pendingFavoriteSchema>;
