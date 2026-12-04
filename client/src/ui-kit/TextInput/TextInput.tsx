import { chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { usePresenter, type TextInputProps } from "./_logic/usePresenter";

export type { TextInputProps } from "./_logic/usePresenter";

// .field__control of design/library: the input in its frame, with room for a button after it. The base of every
// text field: Field adds a label and a note to it, PasswordField an eye.
export const TextInput: FC<TextInputProps> = (props) => {
    const { value, endElement, inputProps, handleChange } = usePresenter(props);

    return (
        <chakra.span
            display="flex"
            alignItems="center"
            gap="2"
            py="1"
            pe="1"
            ps="4"
            borderWidth="1px"
            borderColor="border"
            rounded="md"
            bg="bg"
            transition="border-color {durations.fast} {easings.standard}"
            // In this order, as in design/library: an invalid field keeps its accent border on hover.
            css={{
                "&:hover": { borderColor: "fg.subtle" },
                "&:has([aria-invalid=true]), &:focus-within": { borderColor: "accent.solid" },
                "&:has(input:disabled)": { opacity: 0.5 },
            }}
        >
            <chakra.input
                flex="1"
                minW="0"
                minH="10"
                bg="transparent"
                border="0"
                p="0"
                color="fg"
                fontSize="md"
                fontWeight="medium"
                outline="none"
                _placeholder={{ color: "fg.subtle" }}
                _disabled={{ cursor: "not-allowed" }}
                // The browser paints an autofilled input in its own colours: an inset shadow of the field's
                // background covers its fill, and the fill itself waits for a transition that never ends.
                _autofill={{
                    boxShadow: "0 0 0 1000px {colors.bg} inset",
                    WebkitTextFillColor: "{colors.fg}",
                    caretColor: "{colors.fg}",
                    transition: "background-color 600000s 0s",
                }}
                // After the styles, so a caller can change one; before the input's own props, so it cannot replace them.
                {...inputProps}
                value={value}
                onChange={handleChange}
            />
            {endElement}
        </chakra.span>
    );
};
