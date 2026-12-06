import { useFeatureFlag } from "~/lib/featureFlags";

type UsePresenterResult = {
    // New accounts can be created: the `signUp` flag, followed with no reload.
    isOpen: boolean;
};

export const usePresenter = (): UsePresenterResult => {
    return { isOpen: useFeatureFlag("signUp") };
};
