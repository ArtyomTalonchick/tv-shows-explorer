import type { ChipProps } from "~/ui-kit/Chip/Chip";
import { trackEvent } from "~/lib/activity";
import { withViewTransition } from "~/lib/viewTransition";
import { showToast } from "~/ui-kit/toast/showToast";
import { useAnswer, useAskedGenre, useIsAnswerCurrent } from "~/stores/searchStore";
import { RESULTS_CHANGE_TRANSITION } from "~/App/SearchPage/constants";
import { selectGenre } from "./_tasks/selectGenre";

export type GenreFilterChipProps = {
    // `null` is «All».
    genre: string | null;
    count: number;
};

type UsePresenterResult = {
    chip: ChipProps;
    // The genre the chip shows, «All» among them: its text, and what its click reports.
    genreName: string;
};

export const usePresenter = ({ genre, count }: GenreFilterChipProps): UsePresenterResult => {
    const isCurrent = useIsAnswerCurrent();
    const asked = useAskedGenre();
    const answer = useAnswer();
    // Another genre of the shown query is marked as soon as it is asked; while a new query waits and loads, the shown
    // results keep their own.
    const selected = isCurrent ? asked : (answer?.data?.genre ?? null);

    const select = async (): Promise<void> => {
        try {
            await selectGenre(genre, withViewTransition(RESULTS_CHANGE_TRANSITION));
        } catch {
            trackEvent("errorShown", { error: "genreNotChanged" });
            showToast({ icon: "alert", tone: "accent", urgent: true, text: "Couldn’t change the genre" });
        }
    };

    const genreName = genre ?? "All";

    return {
        chip: { children: genreName, count, selected: genre === selected, onClick: () => void select() },
        genreName,
    };
};
