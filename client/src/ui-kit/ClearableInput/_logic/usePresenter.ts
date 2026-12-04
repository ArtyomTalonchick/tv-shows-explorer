import type { FieldButtonProps } from "~/ui-kit/FieldButton/FieldButton";
import type { TextInputProps } from "~/ui-kit/TextInput/TextInput";

// The props of the input in its frame, but its end: Clear takes it.
export type ClearableInputProps = Omit<TextInputProps, "endElement">;

type UsePresenterResult = {
    textInputProps: ClearableInputProps;
    // Clear, shown only while there is text to clear, and off with the input.
    clear: FieldButtonProps | null;
};

export const usePresenter = (props: ClearableInputProps): UsePresenterResult => {
    if (props.value === "") {
        return { textInputProps: props, clear: null };
    }

    return {
        textInputProps: props,
        clear: {
            icon: "close",
            label: "Clear the text",
            disabled: props.disabled === true,
            onClick: () => props.onChange(""),
        },
    };
};
