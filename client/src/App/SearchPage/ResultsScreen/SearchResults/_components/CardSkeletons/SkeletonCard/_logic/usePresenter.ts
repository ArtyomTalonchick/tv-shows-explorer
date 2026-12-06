import { useFeatureFlag } from "~/lib/featureFlags";
import type { ShowCardDesign } from "~/types/ShowCardDesign";

type UsePresenterResult = {
    // The design of the cards the skeleton stands for.
    design: ShowCardDesign;
};

export const usePresenter = (): UsePresenterResult => {
    return { design: useFeatureFlag("showCard") };
};
