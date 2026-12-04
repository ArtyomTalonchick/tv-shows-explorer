import type { FC } from "react";
import { FieldButton } from "~/ui-kit/FieldButton/FieldButton";
import { TextInput } from "~/ui-kit/TextInput/TextInput";
import { usePresenter, type ClearableInputProps } from "./_logic/usePresenter";

export type { ClearableInputProps } from "./_logic/usePresenter";

// The input in its frame with Clear after it, while there is text.
export const ClearableInput: FC<ClearableInputProps> = (props) => {
    const { textInputProps, clear } = usePresenter(props);

    return <TextInput {...textInputProps} endElement={clear && <FieldButton {...clear} />} />;
};
