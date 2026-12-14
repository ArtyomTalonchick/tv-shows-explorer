import type { FC } from "react";
import { SignUpClosed } from "./SignUpClosed/SignUpClosed";
import { SignUpForm } from "./SignUpForm/SignUpForm";
import { ToSearch } from "./ToSearch/ToSearch";
import { usePresenter, type SignUpContent } from "./_logic/usePresenter";

const CONTENTS = {
    signedIn: ToSearch,
    closed: SignUpClosed,
    form: SignUpForm,
} satisfies Record<SignUpContent, FC>;

// The sign-up page at /sign-up: the form while sign-up is open, and why there is none while it is closed. A
// signed-in user is taken to the search.
export const SignUpPage: FC = () => {
    const content = usePresenter();
    const Content = CONTENTS[content];

    return <Content />;
};
