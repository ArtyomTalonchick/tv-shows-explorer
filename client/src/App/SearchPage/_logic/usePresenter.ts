import { useIsStart } from "../_stores/screenStore";

type UsePresenterResult = {
    isStart: boolean;
};

// The screens read the search state from the stores themselves; the page only chooses which one to show.
export const usePresenter = (): UsePresenterResult => {
    const isStart = useIsStart();

    return { isStart };
};
