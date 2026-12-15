import { zodResolver } from "@hookform/resolvers/zod";
import type { Credentials } from "@tv-shows-explorer/shared";
import type { SubmitEvent } from "react";
import { useController, useForm } from "react-hook-form";
import { useLocation } from "react-router";
import { EMAIL_FORMAT_ERROR, SERVER_FAILED_ALERT } from "~/App/constants";
import type { AuthPageProps } from "~/App/_components/AuthPage/AuthPage";
import type { FieldProps } from "~/ui-kit/Field/Field";
import type { PasswordFieldProps } from "~/ui-kit/PasswordField/PasswordField";
import { trackEvent } from "~/lib/activity";
import { useFeatureFlag } from "~/lib/featureFlags";
import { toPendingFavorite } from "~/utils/favorites/toPendingFavorite/toPendingFavorite";
import { useIsSignedIn } from "~/stores/sessionStore";
import { signInFormSchema } from "./signInFormSchema";
import { signIn, type SignInResult } from "./_tasks/signIn";

// The form alert after a sign-in that did not sign the user in; a signed-in user leaves the page.
const ALERTS: Record<Exclude<SignInResult, "signed-in">, string> = {
    "wrong-credentials": "Wrong email or password.",
    failed: SERVER_FAILED_ALERT,
};

// The error the activity reports for the alert shown.
const SHOWN_ERRORS = {
    "wrong-credentials": "wrongCredentials",
    failed: "signInFailed",
} as const satisfies Record<Exclude<SignInResult, "signed-in">, string>;

// The error under a field its schema refuses.
const FIELD_ERRORS: Record<keyof Credentials, string> = {
    email: EMAIL_FORMAT_ERROR,
    password: "Enter your password",
};

type UsePresenterResult = {
    // A signed-in user is sent to the search: after a sign-in, or opening the page signed in.
    isSignedIn: boolean;
    // What went wrong with the last request, above the fields.
    alert: string | null;
    email: FieldProps;
    password: PasswordFieldProps;
    // A request is on its way: the fields are disabled and the button shows a spinner.
    isLoading: boolean;
    handleSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
    // The way to the sign-up under the card; none while sign-up is closed.
    footer: AuthPageProps["footer"];
};

// The sign-in form, checked by `signInFormSchema`. The fields are checked on «Sign in», and from then on as they
// change, so an error goes once its value is right; a request goes only with both right, else the first wrong field
// takes the focus. The values stay after a failure, for a fix or a retry.
export const usePresenter = (): UsePresenterResult => {
    const { control, formState, setError, handleSubmit } = useForm<Credentials>({
        defaultValues: { email: "", password: "" },
        resolver: zodResolver(signInFormSchema, {
            error: (issue) => FIELD_ERRORS[issue.path?.[0] as keyof Credentials],
        }),
    });
    const email = useController({ control, name: "email" });
    const password = useController({ control, name: "password" });
    const isLoading = formState.isSubmitting;
    // The show a guest bookmarked, when they came by the «Sign in» of its toast.
    const pending = toPendingFavorite(useLocation().state);
    const isSignUpOpen = useFeatureFlag("signUp");
    const isSignedIn = useIsSignedIn();

    const submit = async (credentials: Credentials): Promise<void> => {
        const result = await signIn(credentials, pending);
        if (result !== "signed-in") {
            setError("root", { message: ALERTS[result] });
            trackEvent("errorShown", { error: SHOWN_ERRORS[result] });
        }
    };

    return {
        isSignedIn,
        alert: formState.errors.root?.message ?? null,
        email: {
            ...email.field,
            label: "Email",
            type: "email",
            autoComplete: "email",
            placeholder: "name@example.com",
            error: email.fieldState.error?.message,
            disabled: isLoading,
        },
        password: {
            ...password.field,
            label: "Password",
            autoComplete: "current-password",
            error: password.fieldState.error?.message,
            disabled: isLoading,
        },
        isLoading,
        handleSubmit: (event: SubmitEvent<HTMLFormElement>) => void handleSubmit(submit)(event),
        footer: isSignUpOpen ? { text: "No account yet?", link: "Sign up", to: "/sign-up" } : null,
    };
};
