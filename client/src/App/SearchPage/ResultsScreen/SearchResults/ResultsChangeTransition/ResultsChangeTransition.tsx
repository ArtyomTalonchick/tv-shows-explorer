import { Global } from "@emotion/react";
import type { FC } from "react";
import { SearchBarOnTopTransition } from "~/App/SearchPage/ResultsScreen/_components/SearchBarOnTopTransition/SearchBarOnTopTransition";
import { RESULTS_CHANGE_TRANSITION } from "~/App/SearchPage/constants";
import { usePresenter } from "./_logic/usePresenter";

// The styles of a change of the results — a genre: the cards move to their new places, under the header. Global, as
// the view transition pseudo-elements hang on <html>; mounted with the results area, which renders the cards before
// and after the change.
export const ResultsChangeTransition: FC = () => {
    const global = usePresenter();

    return (
        <>
            <Global {...global} />
            <SearchBarOnTopTransition type={RESULTS_CHANGE_TRANSITION} />
        </>
    );
};
