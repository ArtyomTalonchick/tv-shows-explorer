import { zodResolver } from "@hookform/resolvers/zod";
import { PASSWORD_MIN_LENGTH } from "@tv-shows-explorer/shared";
import type { SubmitEvent } from "react";
import { useController, useForm } from "react-hook-form";
import { useLocation } from "react-router";
import { EMAIL_FORMAT_ERROR, SERVER_FAILED_ALERT } from "~/App/constants";
import type { FieldProps } from "~/ui-kit/Field/Field";
import type { PasswordFieldProps } from "~/ui-kit/PasswordField/PasswordField";
import { trackEvent } from "~/lib/activity";
import { toPendingFavorite } from "~/utils/favorites/toPendingFavorite/toPendingFavorite";
import type { EmailErrorProps } from "../EmailError/EmailError";
import { signUpFormSchema, type SignUpForm } from "./signUpFormSchema";
import { signUp } from "./_tasks/signUp";

// The error under a field its schema refuses.
const FIELD_ERRORS: Record<keyof SignUpForm, string> = {
    email: EMAIL_FORMAT_ERROR,
    password: `The password needs at least ${PASSWORD_MIN_LENGTH} characters`,
    passwordConfirmation: "Enter the same password again",
};

type UsePresenterResult = {
    // The server did not answer the last request, above the fields.
    alert: string | null;
    email: FieldProps;
    // The error under the email field, or null while the email has none.
    emailError: EmailErrorProps | null;
    password: PasswordFieldProps;
    passwordConfirmation: PasswordFieldProps;
    // A request is on its way: the fields are disabled and the button shows a spinner.
    isLoading: boolean;
    handleSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
};

// The sign-up form, checked by `signUpFormSchema`: the shared rule and the password typed again. A field is checked
// when it is left and on «Create account», and from then on as it changes, so an error goes once its value is right;
// a change of the password checks its confirmation again, whose error shows only once the confirmation was left or
// «Create account» pressed. A request goes only with all of them right, else the first
// wrong field takes the focus. A taken email stands under the email field until the email changes. The values stay
// after a failure, for a fix or a retry.
export const usePresenter = (): UsePresenterResult => {
    const { control, formState, setError, handleSubmit } = useForm<SignUpForm>({
        mode: "onTouched",
        defaultValues: { email: "", password: "", passwordConfirmation: "" },
        resolver: zodResolver(signUpFormSchema, {
            error: (issue) => FIELD_ERRORS[issue.path?.[0] as keyof SignUpForm],
        }),
    });
    const email = useController({ control, name: "email" });
    const password = useController({ control, name: "password", rules: { deps: ["passwordConfirmation"] } });
    const passwordConfirmation = useController({ control, name: "passwordConfirmation" });
    const isLoading = formState.isSubmitting;
    // The show a guest bookmarked, when they came by the «Sign in» of its toast and then the sign-in page.
    const pending = toPendingFavorite(useLocation().state);
    const emailFieldError = email.fieldState.error;
    // Read before the condition below: a field state subscribes to what is read of it, and an error left unread
    // would not render the page when it comes.
    const confirmationError = passwordConfirmation.fieldState.error?.message;
    // The user has reached the confirmation: left it, or pressed «Create account».
    const confirmationReached = passwordConfirmation.fieldState.isTouched || formState.isSubmitted;

    // Only the credentials go to the server: the confirmation is the form's.
    const submit = async (form: SignUpForm): Promise<void> => {
        const result = await signUp({ email: form.email, password: form.password }, pending);
        if (result === "email-taken") {
            setError("email", { type: "taken" });
            trackEvent("errorShown", { error: "emailTaken" });
        }
        if (result === "failed") {
            setError("root", { message: SERVER_FAILED_ALERT });
            trackEvent("errorShown", { error: "signUpFailed" });
        }
    };

    return {
        alert: formState.errors.root?.message ?? null,
        email: {
            ...email.field,
            label: "Email",
            type: "email",
            autoComplete: "email",
            placeholder: "name@example.com",
            disabled: isLoading,
        },
        emailError: emailFieldError
            ? { isTaken: emailFieldError.type === "taken", message: emailFieldError.message ?? "" }
            : null,
        password: {
            ...password.field,
            label: "Password",
            autoComplete: "new-password",
            hint: `At least ${PASSWORD_MIN_LENGTH} characters`,
            error: password.fieldState.error?.message,
            disabled: isLoading,
        },
        passwordConfirmation: {
            ...passwordConfirmation.field,
            label: "Confirm password",
            autoComplete: "new-password",
            error: confirmationReached ? confirmationError : undefined,
            disabled: isLoading,
        },
        isLoading,
        handleSubmit: (event: SubmitEvent<HTMLFormElement>) => void handleSubmit(submit)(event),
    };
};
