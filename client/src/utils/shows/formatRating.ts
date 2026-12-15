import type { Show } from "@tv-shows-explorer/shared";

// The rating of a show card: «★ 8.2»; a whole rating keeps its decimal, «★ 8.0». `null` for a show with no rating.
export const formatRating = (rating: Show["rating"]): string | null => {
    if (rating === null) {
        return null;
    }
    return `★ ${rating.toFixed(1)}`;
};
