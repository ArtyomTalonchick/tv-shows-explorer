import { Button, chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { Navigate } from "react-router";
import { AuthPage } from "~/App/_components/AuthPage/AuthPage";
import { Field } from "~/ui-kit/Field/Field";
import { FormAlert } from "~/ui-kit/FormAlert/FormAlert";
import { PasswordField } from "~/ui-kit/PasswordField/PasswordField";
import { usePresenter } from "./_logic/usePresenter";

// The sign-in page at /sign-in: .auth-card__form of design/v0.3 with the alert of the last request, the fields and
// «Sign in». A signed-in user is taken to the search.
export const SignInPage: FC = () => {
    const { isSignedIn, alert, email, password, isLoading, handleSubmit, footer } = usePresenter();

    if (isSignedIn) {
        return <Navigate to="/" replace />;
    }
    return (
        <AuthPage
            eyebrow="Welcome back"
            title="Sign in"
            text="Your favourites are kept with your account."
            footer={footer}
        >
            <chakra.form display="grid" gap="6" noValidate onSubmit={handleSubmit}>
                {alert && <FormAlert>{alert}</FormAlert>}
                <Field {...email} />
                <PasswordField {...password} />
                <Button
                    type="submit"
                    size="md"
                    w="full"
                    loading={isLoading}
                    loadingText="Signing in…"
                    data-activity="signIn"
                >
                    Sign in
                </Button>
            </chakra.form>
        </AuthPage>
    );
};
