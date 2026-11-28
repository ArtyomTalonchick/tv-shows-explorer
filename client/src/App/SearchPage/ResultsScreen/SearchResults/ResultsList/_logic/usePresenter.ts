import type { Show } from "@tv-shows-explorer/shared";
import { useAnswer } from "~/stores/searchStore";

type UsePresenterResult = {
    // One page of the shown answer.
    shows: Show[];
};

export const usePresenter = (): UsePresenterResult => {
    const answer = useAnswer();

    return { shows: answer?.data?.shows ?? [] };
};
