import { render, screen } from "@testing-library/react";
import { useFeatureFlag } from "~/lib/featureFlags";
import { Provider } from "~/App/Provider/Provider";
import { SignUpPage } from "../SignUpPage";

vi.mock("~/lib/featureFlags", () => ({ useFeatureFlag: vi.fn() }));

const renderPage = (): void => {
    render(
        <Provider>
            <SignUpPage />
        </Provider>,
    );
};

describe("SignUpPage", () => {
    it("shows the form while sign-up is open", () => {
        vi.mocked(useFeatureFlag).mockReturnValue(true);
        renderPage();

        expect(useFeatureFlag).toHaveBeenCalledWith("signUp");
        expect(screen.getByRole("button", { name: "Create account" })).toBeInTheDocument();
    });

    it("shows why there is no form, and the way to sign in, while sign-up is closed", () => {
        vi.mocked(useFeatureFlag).mockReturnValue(false);
        renderPage();

        expect(screen.getByRole("heading", { name: "Sign-up is closed" })).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Create account" })).not.toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/sign-in");
        expect(screen.queryByText("Have an account?")).not.toBeInTheDocument();
    });
});
