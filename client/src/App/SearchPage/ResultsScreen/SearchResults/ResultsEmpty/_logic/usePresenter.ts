import { getClickTrackingProps, type ClickTrackingProps } from "~/lib/activity";
import { useAnswer } from "~/stores/searchStore";
import { clearSearch } from "~/tasks/search/clearSearch";
import { SEARCH_FIELD_ID } from "~/App/SearchPage/constants";

type UsePresenterResult = {
    // The query nothing was found for.
    query: string;
    // «Clear search»: empties the field and gives it the focus back, as the × button does.
    onClear: () => void;
    // «Clear search» reports its click.
    clearTrackingProps: ClickTrackingProps;
};

export const usePresenter = (): UsePresenterResult => {
    const query = useAnswer()?.query ?? "";

    const handleClear = (): void => {
        clearSearch();
        document.getElementById(SEARCH_FIELD_ID)?.focus();
    };

    return {
        query,
        onClear: handleClear,
        clearTrackingProps: getClickTrackingProps("searchClear", { place: "empty" }),
    };
};
