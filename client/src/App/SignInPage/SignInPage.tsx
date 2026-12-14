import { Button, chakra } from "@chakra-ui/react";
import type { FC } from "react";
import { AuthPage } from "~/App/_components/AuthPage/AuthPage";
import { Field } from "~/ui-kit/Field/Field";
import { FormAlert } from "~/ui-kit/FormAlert/FormAlert";
import { PasswordField } from "~/ui-kit/PasswordField/PasswordField";
import { usePresenter } from "./_logic/usePresenter";

// The sign-in page at /sign-in: .auth-card__form of design/v0.3 with the alert of the last request, the fields and
// «Sign in».
export const SignInPage: FC = () => {
    const { alert, email, password, isLoading, handleSubmit, footer } = usePresenter();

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
