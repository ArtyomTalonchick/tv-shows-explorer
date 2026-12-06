import type { Show } from "@tv-shows-explorer/shared";
import { useFeatureFlag } from "~/lib/featureFlags";
import { useAnswer, useIsLate } from "~/stores/searchStore";
import type { ShowCardDesign } from "~/types/ShowCardDesign";

type UsePresenterResult = {
    // One page of the shown answer.
    shows: Show[];
    // The answer of another genre or page is late: card skeletons in place of the cards.
    isLate: boolean;
    // The design of the cards, which sets the columns of the grid.
    design: ShowCardDesign;
};

export const usePresenter = (): UsePresenterResult => {
    const answer = useAnswer();
    const isLate = useIsLate();
    const design = useFeatureFlag("showCard");

    return { shows: answer?.data?.shows ?? [], isLate, design };
};
