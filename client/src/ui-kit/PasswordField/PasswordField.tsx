import type { FC } from "react";
import { Field } from "~/ui-kit/Field/Field";
import { FieldButton } from "~/ui-kit/FieldButton/FieldButton";
import { usePresenter, type PasswordFieldProps } from "./_logic/usePresenter";

export type { PasswordFieldProps } from "./_logic/usePresenter";

// .field of design/library for a password: the field with an eye that shows the password as text and hides it again.
export const PasswordField: FC<PasswordFieldProps> = (props) => {
    const { fieldProps, eye } = usePresenter(props);

    return <Field {...fieldProps} endElement={<FieldButton {...eye} />} />;
};
