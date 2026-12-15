import { useAnswer } from "~/stores/searchStore";
import { listGenreChips, type ChipItem } from "./_utils/listGenreChips";

type UsePresenterResult = {
    // «All» with the number of all the found shows, then the genres of the shown answer.
    chips: ChipItem[];
};

export const usePresenter = (): UsePresenterResult => {
    const answer = useAnswer();

    return { chips: listGenreChips(answer?.data ?? null) };
};
