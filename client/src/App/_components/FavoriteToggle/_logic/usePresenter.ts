import type { Show } from "@tv-shows-explorer/shared";
import { useFavoriteById } from "~/stores/favoritesStore";
import { toggle, type FavoriteTogglePlace } from "./toggle/toggle";
import { formatToggleLabel } from "./_utils/formatToggleLabel";

export type FavoriteToggleProps = {
    // The show the bookmark adds to the favourites or removes from them.
    show: Omit<Show, "rating">;
    // Where the bookmark sits: `card` floats over a poster in a glass circle, and says what it did in a toast; `list`
    // sits plain in a row of the favourites list, whose row itself says so, and only a failure has a toast.
    place?: FavoriteTogglePlace;
};

type UsePresenterResult = {
    show: FavoriteToggleProps["show"];
    // The show is a favourite.
    pressed: boolean;
    // What a press does to the show, as the activity reports its click; a guest's press too, which changes nothing.
    action: "add" | "remove";
    // What a press does, for screen readers: «Add Dark to favourites»; in the list, where a show not saved is one
    // removed there, «Put Dark back in favourites».
    label: string;
    place: FavoriteTogglePlace;
    // Adds or removes the show, and says so in a toast; in the list, only a failure says so.
    handleClick: () => void;
};

export const usePresenter = ({ show, place = "card" }: FavoriteToggleProps): UsePresenterResult => {
    const isSaved = useFavoriteById(show.id) !== null;

    return {
        show,
        pressed: isSaved,
        action: isSaved ? "remove" : "add",
        label: formatToggleLabel({ name: show.name, isSaved, place }),
        place,
        handleClick: () => void toggle(show, place),
    };
};
