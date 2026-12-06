import type { Show } from "@tv-shows-explorer/shared";
import { formatRating } from "~/logic/shows/formatRating";
import { formatShowYears } from "~/logic/shows/formatShowYears";

export type ShowDetailsProps = {
    show: Pick<Show, "name" | "rating" | "premiered" | "ended" | "genres">;
};

type UsePresenterResult = {
    name: string;
    // «★ 8.2», or `null`: no line for a show with no rating.
    ratingLabel: string | null;
    // «2017–2020», or `null` with no start date.
    years: string | null;
    genres: string[];
};

export const usePresenter = ({ show }: ShowDetailsProps): UsePresenterResult => {
    return {
        name: show.name,
        ratingLabel: formatRating(show.rating),
        years: formatShowYears(show),
        genres: show.genres,
    };
};
