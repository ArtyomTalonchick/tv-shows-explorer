import type { FavoriteTogglePlace } from "../toggle/toggle";

type FormatToggleLabelParams = {
    // The name of the show.
    name: string;
    // The show is a favourite.
    isSaved: boolean;
    place: FavoriteTogglePlace;
};

// What a press does, for screen readers: «Add Dark to favourites»; in the list, where a show not saved is one removed
// there, «Put Dark back in favourites».
export const formatToggleLabel = ({ name, isSaved, place }: FormatToggleLabelParams): string => {
    if (isSaved) {
        return `Remove ${name} from favourites`;
    }
    if (place === "list") {
        return `Put ${name} back in favourites`;
    }
    return `Add ${name} to favourites`;
};
