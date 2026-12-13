import { useMemo, useRef, type RefObject } from "react";
import { getClickTrackingProps, type ClickTrackingProps } from "~/lib/activity";
import { debounce } from "~/lib/debounce";
import { withViewTransition } from "~/lib/viewTransition";
import type { SearchInputProps } from "~/ui-kit/SearchInput/SearchInput";
import { useSearchValue } from "~/stores/searchStore";
import { clearSearch } from "~/tasks/search/clearSearch";
import { useIsSwapping } from "~/App/SearchPage/_stores/screenStore";
import { RESULTS_CHANGE_TRANSITION, SEARCH_FIELD_ID } from "~/App/SearchPage/constants";
import { changeQuery } from "./_tasks/changeQuery";
import { searchQuery } from "./_tasks/searchQuery";

// The props of the field (`size`, `onFocus`, `autoFocus`, `caretColor`…) go to it as they are. What it holds, its
// name, its placeholder, its id and its × button, which reports its click, are the search's own; `clearable` shows the × while it holds text.
export type SearchFieldProps = Omit<
    SearchInputProps,
    "value" | "onChange" | "onClear" | "clearButtonProps" | "label" | "placeholder" | "id" | "ref"
> & {
    clearable?: boolean;
};

// The search goes once typing has stopped for this long.
const SEARCH_DEBOUNCE_MS = 400;

type UsePresenterResult = {
    inputProps: Omit<SearchFieldProps, "clearable">;
    id: string;
    ref: RefObject<HTMLInputElement | null>;
    value: string;
    handleChange: (value: string) => void;
    // The × button: empties the field, forgets the search and gives the field the focus back.
    handleClear: (() => void) | undefined;
    // The × reports its click.
    clearTrackingProps: ClickTrackingProps;
};

export const usePresenter = ({ clearable = false, ...inputProps }: SearchFieldProps): UsePresenterResult => {
    const ref = useRef<HTMLInputElement>(null);
    const value = useSearchValue();
    // While the screens swap, iOS would draw the caret flying over the animation.
    const isSwapping = useIsSwapping();
    // Made once: each keystroke restarts its wait.
    const search = useMemo(
        () => debounce(() => void searchQuery(withViewTransition(RESULTS_CHANGE_TRANSITION)), SEARCH_DEBOUNCE_MS),
        [],
    );

    const handleChange = (next: string): void => {
        changeQuery(next, withViewTransition(RESULTS_CHANGE_TRANSITION));
        search();
    };

    const clear = (): void => {
        clearSearch();
        ref.current?.focus();
    };

    return {
        inputProps: { ...inputProps, caretColor: isSwapping ? "transparent" : inputProps.caretColor },
        id: SEARCH_FIELD_ID,
        ref,
        value,
        handleChange,
        handleClear: clearable ? clear : undefined,
        clearTrackingProps: getClickTrackingProps("searchClear", { place: "field" }),
    };
};
