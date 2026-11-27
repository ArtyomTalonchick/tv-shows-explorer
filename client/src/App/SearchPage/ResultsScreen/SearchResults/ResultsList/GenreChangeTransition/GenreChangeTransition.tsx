import { Global } from "@emotion/react";
import type { FC } from "react";
import { SearchBarOnTopTransition } from "~/App/SearchPage/ResultsScreen/_components/SearchBarOnTopTransition/SearchBarOnTopTransition";
import { GENRE_CHANGE_TRANSITION } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { usePresenter } from "./_logic/usePresenter";

// The styles of a genre change: the cards move to their new places, under the header. Global, as the view transition
// pseudo-elements hang on <html>; mounted with the list, which renders the cards before and after the change.
export const GenreChangeTransition: FC = () => {
    const global = usePresenter();

    return (
        <>
            <Global {...global} />
            <SearchBarOnTopTransition type={GENRE_CHANGE_TRANSITION} />
        </>
    );
};
