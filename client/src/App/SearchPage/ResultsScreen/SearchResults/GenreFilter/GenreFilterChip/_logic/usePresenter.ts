import type { ChipProps } from "~/lib/ui-kit/Chip/Chip";
import { withViewTransition } from "~/lib/screen/withViewTransition";
import { showToast } from "~/lib/toast/showToast";
import { useAnswer, useAskedGenre, useIsAnswerCurrent } from "~/stores/searchStore";
import { GENRE_CHANGE_TRANSITION } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { selectGenre } from "./_tasks/selectGenre";

export type GenreFilterChipProps = {
    // `null` is «All».
    genre: string | null;
    count: number;
};

export const usePresenter = ({ genre, count }: GenreFilterChipProps): ChipProps => {
    const isCurrent = useIsAnswerCurrent();
    const asked = useAskedGenre();
    const answer = useAnswer();
    // Another genre of the shown query is marked as soon as it is asked; while a new query waits and loads, the shown
    // results keep their own.
    const selected = isCurrent ? asked : (answer?.data?.genre ?? null);

    const select = async (): Promise<void> => {
        try {
            await selectGenre(genre, withViewTransition(GENRE_CHANGE_TRANSITION));
        } catch {
            showToast({ icon: "alert", tone: "accent", urgent: true, text: "Couldn’t change the genre" });
        }
    };

    return { children: genre ?? "All", count, selected: genre === selected, onClick: () => void select() };
};
