import type { Show } from "@tv-shows-explorer/shared";
import { useAnswer, useIsLate } from "~/stores/searchStore";

type UsePresenterResult = {
    // One page of the shown answer.
    shows: Show[];
    // The answer of another genre or page is late: card skeletons in place of the cards.
    isLate: boolean;
};

export const usePresenter = (): UsePresenterResult => {
    const answer = useAnswer();
    const isLate = useIsLate();

    return { shows: answer?.data?.shows ?? [], isLate };
};
