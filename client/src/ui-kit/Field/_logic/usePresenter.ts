import { useId, type ReactNode } from "react";
import type { TextInputProps } from "~/ui-kit/TextInput/TextInput";

// The props of the input in its frame, with a label above and a note under it.
export type FieldProps = TextInputProps & {
    label: string;
    // Under the field while it has no error: what the value must be.
    hint?: string;
    // Under the field in place of the hint, and the field is marked invalid; it may hold a link.
    error?: ReactNode;
};

type UsePresenterResult = Pick<FieldProps, "label" | "hint"> & {
    // Shown in place of the hint, and the field is marked invalid; `null` while it is valid.
    error: Exclude<ReactNode, undefined>;
    // The rest of the props, for the input in its frame.
    textInputProps: TextInputProps;
    // `aria-invalid` of the input: absent while it is valid.
    ariaInvalid: true | undefined;
    // The id of the input, which its label names.
    inputId: string;
    // The id of the hint or the error under the input.
    noteId: string;
    // `aria-describedby` of the input: the note, while there is one.
    describedBy: string | undefined;
};

export const usePresenter = ({ label, hint, error, ...textInputProps }: FieldProps): UsePresenterResult => {
    const inputId = useId();
    const noteId = useId();
    // An error that shows nothing (`false`, `""`) is none: the field is marked invalid only while it shows one.
    const shownError = error || null;
    const isInvalid = shownError !== null;
    const hasNote = isInvalid || (hint !== undefined && hint !== "");

    return {
        label,
        hint,
        error: shownError,
        textInputProps,
        ariaInvalid: isInvalid ? true : undefined,
        inputId,
        noteId,
        describedBy: hasNote ? noteId : undefined,
    };
};
