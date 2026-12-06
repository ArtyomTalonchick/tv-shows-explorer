import type { Show } from "@tv-shows-explorer/shared";
import { useLayoutEffect, useRef } from "react";
import { useFeatureFlag } from "~/lib/featureFlags";
import { withViewTransition } from "~/lib/viewTransition";
import { useAnswer, useIsLate } from "~/stores/searchStore";
import { RESULTS_CHANGE_TRANSITION } from "~/App/SearchPage/constants";
import { reloadFirstPage } from "./_tasks/reloadFirstPage";

type UsePresenterResult = {
    // One page of the shown answer.
    shows: Show[];
    // The answer of another genre or page is late: card skeletons in place of the cards.
    isLate: boolean;
};

export const usePresenter = (): UsePresenterResult => {
    const answer = useAnswer();
    const isLate = useIsLate();
    const design = useFeatureFlag("showCard");
    const shownDesign = useRef(design);

    // Another design of the cards holds another number of shows a page: the shown results ask page 1 again, in the
    // new size. A layout effect runs before the paint: the skeletons of the new design come in the frame of the new
    // flag, with no frame of the shown cards rebuilt in the new grid.
    useLayoutEffect(() => {
        if (shownDesign.current === design) {
            return;
        }
        shownDesign.current = design;
        void reloadFirstPage(withViewTransition(RESULTS_CHANGE_TRANSITION));
    }, [design]);

    return { shows: answer?.data?.shows ?? [], isLate };
};
