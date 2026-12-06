import { useFeatureFlag } from "~/lib/featureFlags";
import { getPerPage } from "~/logic/search/getPerPage";

type UsePresenterResult = {
    // One key per placeholder: as many as a page of the cards of the showCard flag holds.
    skeletons: number[];
};

export const usePresenter = (): UsePresenterResult => {
    const perPage = getPerPage(useFeatureFlag("showCard"));

    return { skeletons: Array.from({ length: perPage }, (_, index) => index) };
};
