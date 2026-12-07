import { Global } from "@emotion/react";
import type { FC } from "react";
import { SearchBarOnTopTransition } from "~/App/SearchPage/ResultsScreen/SearchResults/_components/SearchBarOnTopTransition/SearchBarOnTopTransition";
import {
    PAGE_BACK_TRANSITION,
    PAGE_FORWARD_TRANSITION,
} from "~/App/SearchPage/ResultsScreen/SearchResults/ResultsList/constants";
import { usePresenter } from "./_logic/usePresenter";

// The styles of a page change: the grid slides by its direction, under the header. Global, as the view transition
// pseudo-elements hang on <html>; mounted with the list, which renders the grid before and after the change.
export const PageChangeTransition: FC = () => {
    const global = usePresenter();

    return (
        <>
            <Global {...global} />
            <SearchBarOnTopTransition type={PAGE_FORWARD_TRANSITION} />
            <SearchBarOnTopTransition type={PAGE_BACK_TRANSITION} />
        </>
    );
};
