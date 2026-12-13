import type { HTMLChakraProps } from "@chakra-ui/react";
import type { ChangeEvent, Ref } from "react";

// The props of the input itself (`placeholder`, `autoFocus`, `onFocus`, `ref`, `caretColor`…) go to it as they are.
// Taken over here: the value is a string, `onChange` gets it instead of the event, and `size` is the pill's size.
export type SearchInputProps = Omit<HTMLChakraProps<"input">, "value" | "onChange" | "size"> & {
    value: string;
    onChange: (value: string) => void;
    onClear?: () => void;
    // `data-*` attributes of the clear button.
    clearButtonProps?: Record<`data-${string}`, string>;
    size?: "md" | "sm";
    // The accessible name: the field has no visible label.
    label: string;
    // Set on the pill, not on the input: lets the page move the field between two layouts with a view transition.
    viewTransitionName?: string;
    // Chakra's props leave out the ref; it goes to the input too.
    ref?: Ref<HTMLInputElement>;
};

type UsePresenterResult = Pick<
    SearchInputProps,
    "value" | "onClear" | "clearButtonProps" | "label" | "viewTransitionName"
> & {
    // The rest of the props, for the input.
    inputProps: HTMLChakraProps<"input"> & { ref?: Ref<HTMLInputElement> };
    size: NonNullable<SearchInputProps["size"]>;
    handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
    // The clear button, while the field holds text.
    showClear: boolean;
};

export const usePresenter = ({
    value,
    onChange,
    onClear,
    clearButtonProps,
    size = "md",
    label,
    viewTransitionName,
    ...inputProps
}: SearchInputProps): UsePresenterResult => {
    return {
        inputProps,
        size,
        viewTransitionName,
        label,
        value,
        handleChange: (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value),
        onClear,
        clearButtonProps,
        showClear: value !== "" && onClear !== undefined,
    };
};
