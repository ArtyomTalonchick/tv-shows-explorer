import type { Show } from "@tv-shows-explorer/shared";
import { formatRating } from "~/logic/shows/formatRating";

export type RatedPosterProps = {
    show: Pick<Show, "name" | "image" | "rating">;
};

type UsePresenterResult = {
    imageSrc: string | undefined;
    imageAlt: string;
    // «★ 8.2».
    ratingLabel: string | null;
};

export const usePresenter = ({ show: { name, image, rating } }: RatedPosterProps): UsePresenterResult => {
    return {
        imageSrc: image ?? undefined,
        imageAlt: `${name} poster`,
        ratingLabel: formatRating(rating),
    };
};
