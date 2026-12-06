import type { Show } from "@tv-shows-explorer/shared";
import { useFeatureFlag } from "~/lib/featureFlags";
import type { ShowCardDesign } from "~/types/ShowCardDesign";

export type ShowCardProps = {
    show: Show;
};

type UsePresenterResult = {
    // The card the showCard flag chose; a change of the flag swaps the cards on an open page.
    design: ShowCardDesign;
};

export const usePresenter = (): UsePresenterResult => {
    return { design: useFeatureFlag("showCard") };
};
