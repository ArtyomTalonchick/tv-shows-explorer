import type { GlobalProps } from "@emotion/react";
import { viewTransitionTypeSelector } from "~/lib/screen/viewTransitionTypeSelector";
import { SEARCH_BAR_ID } from "~/App/SearchPage/ResultsScreen/constants";

export type SearchBarOnTopTransitionProps = {
    // The view transition type of the scenario.
    type: string;
};

// While a view transition runs, the page is drawn as one picture and each named element as its own picture above it;
// the header's own z-index does not count there. So the header is named, and raised with its own named logo and
// field above the named results. It stays in place: the results move under it.
export const usePresenter = ({ type }: SearchBarOnTopTransitionProps): GlobalProps => {
    return {
        styles: {
            [viewTransitionTypeSelector(type)]: {
                [`& #${SEARCH_BAR_ID}`]: {
                    viewTransitionName: SEARCH_BAR_ID,
                },
                [`&::view-transition-group(${SEARCH_BAR_ID}), &::view-transition-group(logo), &::view-transition-group(search-field)`]:
                    {
                        zIndex: 1,
                        animation: "none",
                    },
            },
        },
    };
};
