import { chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { Icon } from "~/ui-kit/Icon/Icon";
import { TextInput } from "~/ui-kit/TextInput/TextInput";
import { usePresenter, type FieldProps } from "./_logic/usePresenter";

export type { FieldProps } from "./_logic/usePresenter";

// .field of design/library: a label, the input in its frame and a hint or an error under it.
export const Field: FC<FieldProps> = (props) => {
    const { label, hint, error, textInputProps, isInvalid, ariaInvalid, inputId, noteId, describedBy } =
        usePresenter(props);

    return (
        <chakra.div display="grid" alignContent="start" gap="2" minW="0">
            <chakra.label htmlFor={inputId} fontSize="sm" fontWeight="semibold" color="fg">
                {label}
            </chakra.label>
            <TextInput
                // Before the field's own props, so a caller cannot replace them.
                {...textInputProps}
                id={inputId}
                aria-invalid={ariaInvalid}
                aria-describedby={describedBy}
            />
            {isInvalid ? (
                <chakra.span
                    id={noteId}
                    display="flex"
                    alignItems="flex-start"
                    gap="2"
                    color="accent.fg"
                    fontSize="sm"
                    fontWeight="medium"
                >
                    <Icon name="alert" boxSize="4" mt="1px" flex="none" />
                    <span>{error}</span>
                </chakra.span>
            ) : (
                hint && (
                    <chakra.span id={noteId} color="fg.subtle" fontSize="sm">
                        {hint}
                    </chakra.span>
                )
            )}
        </chakra.div>
    );
};
