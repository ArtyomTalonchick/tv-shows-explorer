import { Global } from "@emotion/react";
import type { FC } from "react";
import { SearchBarOnTopTransition } from "~/App/SearchPage/ResultsScreen/SearchResults/_components/SearchBarOnTopTransition/SearchBarOnTopTransition";
import { RESULTS_CHANGE_TRANSITION } from "~/App/SearchPage/constants";
import { usePresenter } from "./_logic/usePresenter";

// The styles of a change of the results — a new query, its answer, a genre, Retry: the cards and the genre chips of
// both move to their new places, the others fade out and in, under the header. Global, as the view transition
// pseudo-elements hang on <html>; mounted with the results area, which renders every state before and after the change.
export const ResultsChangeTransition: FC = () => {
    const global = usePresenter();

    return (
        <>
            <Global {...global} />
            <SearchBarOnTopTransition type={RESULTS_CHANGE_TRANSITION} />
        </>
    );
};
