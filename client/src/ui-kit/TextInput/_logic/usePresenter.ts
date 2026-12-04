import type { HTMLChakraProps } from "@chakra-ui/react";
import type { ChangeEvent, ReactNode, Ref } from "react";

// The props of the input itself (`type`, `placeholder`, `autoComplete`, `disabled`, `aria-invalid`, `onBlur`, `ref`…)
// go to it as they are. Taken over here: the value is a string, and `onChange` gets it instead of the event.
export type TextInputProps = Omit<HTMLChakraProps<"input">, "value" | "onChange"> & {
    value: string;
    onChange: (value: string) => void;
    // Inside the frame after the input: a button of a field that extends this one, such as the eye of a password.
    endElement?: ReactNode;
    // Chakra's props leave out the ref; it goes to the input too.
    ref?: Ref<HTMLInputElement>;
};

type UsePresenterResult = Pick<TextInputProps, "value" | "endElement"> & {
    // The rest of the props, for the input.
    inputProps: HTMLChakraProps<"input"> & { ref?: Ref<HTMLInputElement> };
    handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export const usePresenter = ({ value, onChange, endElement, ...inputProps }: TextInputProps): UsePresenterResult => {
    return {
        value,
        endElement,
        inputProps,
        handleChange: (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value),
    };
};
