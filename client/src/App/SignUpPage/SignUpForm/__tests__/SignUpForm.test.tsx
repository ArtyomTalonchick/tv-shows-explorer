import { act, fireEvent, render, screen } from "@testing-library/react";
import type { SessionResponse } from "@tv-shows-explorer/shared";
import { trackEvent } from "~/lib/activity";
import { NO_SESSION, sessionStore } from "~/stores/sessionStore/sessionStore";
import { Provider } from "~/App/Provider/Provider";
import { SignUpForm } from "../SignUpForm";

vi.mock("~/lib/activity", async (importOriginal) => ({
    ...(await importOriginal<typeof import("~/lib/activity")>()),
    trackEvent: vi.fn(),
}));

const SESSION: SessionResponse = {
    accessToken: "access",
    refreshToken: "refresh",
    user: { id: "u1", email: "anna@example.com" },
};

const email = (): HTMLElement => screen.getByLabelText("Email");
const password = (): HTMLElement => screen.getByLabelText("Password");
const confirmation = (): HTMLElement => screen.getByLabelText("Confirm password");
const submit = (): HTMLElement => screen.getByRole("button", { name: "Create account" });

const fillAndSubmit = (): void => {
    fireEvent.change(email(), { target: { value: "anna@example.com" } });
    fireEvent.change(password(), { target: { value: "severance" } });
    fireEvent.change(confirmation(), { target: { value: "severance" } });
    fireEvent.click(submit());
};

describe("SignUpForm", () => {
    beforeEach(() => {
        sessionStore.setState(NO_SESSION);
        render(
            <Provider>
                <SignUpForm />
            </Provider>,
        );
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.clearAllMocks();
    });

    it("marks «Create account» for the activity", () => {
        expect(submit()).toHaveAttribute("data-activity", "signUp");
    });

    it("gives the password rule as a hint before anything is typed", () => {
        expect(password()).toHaveAccessibleDescription("At least 8 characters");
    });

    it("checks a field when it is left, sends nothing while one is wrong and drops an error once right", async () => {
        const fetchMock = vi.fn();
        vi.stubGlobal("fetch", fetchMock);

        fireEvent.change(email(), { target: { value: "anna@example" } });
        fireEvent.blur(email());

        expect(await screen.findByText("Enter an email like name@example.com")).toBeInTheDocument();
        expect(email()).toBeInvalid();

        fireEvent.change(password(), { target: { value: "dark" } });
        fireEvent.click(submit());

        await vi.waitFor(() =>
            expect(password()).toHaveAccessibleDescription("The password needs at least 8 characters"),
        );
        expect(email()).toHaveFocus();
        expect(fetchMock).not.toHaveBeenCalled();

        fireEvent.change(email(), { target: { value: "anna@example.com" } });

        await vi.waitFor(() => expect(email()).not.toHaveAccessibleDescription());
        expect(email()).toBeValid();
    });

    it("signs the new account in, sending only the email and the password", async () => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify(SESSION), { status: 201 }));
        vi.stubGlobal("fetch", fetchMock);

        fillAndSubmit();

        await vi.waitFor(() => expect(sessionStore.getState()).toEqual(SESSION));
        const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        expect(JSON.parse(String(init.body))).toEqual({ email: "anna@example.com", password: "severance" });
        expect(trackEvent).not.toHaveBeenCalled();
    });

    it("sends nothing while the passwords differ, and drops the error once the password matches", async () => {
        const fetchMock = vi.fn();
        vi.stubGlobal("fetch", fetchMock);

        fireEvent.change(email(), { target: { value: "anna@example.com" } });
        fireEvent.change(password(), { target: { value: "severance" } });
        fireEvent.change(confirmation(), { target: { value: "severence" } });
        fireEvent.click(submit());

        await vi.waitFor(() => expect(confirmation()).toHaveAccessibleDescription("Enter the same password again"));
        expect(confirmation()).toBeInvalid();
        expect(confirmation()).toHaveFocus();
        expect(fetchMock).not.toHaveBeenCalled();

        fireEvent.change(password(), { target: { value: "severence" } });

        await vi.waitFor(() => expect(confirmation()).not.toHaveAccessibleDescription());
        expect(confirmation()).toBeValid();
    });

    it("shows no confirmation error when the password is left before the confirmation is reached", async () => {
        fireEvent.change(password(), { target: { value: "severance" } });
        fireEvent.blur(password());
        // The check of a left field is async: let it finish, as nothing on the screen tells it has.
        await act(() => new Promise((resolve) => setTimeout(resolve, 0)));

        expect(password()).toHaveAccessibleDescription("At least 8 characters");
        expect(confirmation()).not.toHaveAccessibleDescription();
        expect(confirmation()).toBeValid();
    });

    it("checks a left confirmation again as the password changes", async () => {
        fireEvent.change(password(), { target: { value: "severance" } });
        fireEvent.blur(password());
        fireEvent.change(confirmation(), { target: { value: "severence" } });
        fireEvent.blur(confirmation());

        await vi.waitFor(() => expect(confirmation()).toHaveAccessibleDescription("Enter the same password again"));

        fireEvent.change(password(), { target: { value: "severence" } });

        await vi.waitFor(() => expect(confirmation()).not.toHaveAccessibleDescription());
        expect(confirmation()).toBeValid();
    });

    it("puts a taken email under the email field, with the way to sign in, until the email changes", async () => {
        vi.stubGlobal("fetch", async () => new Response(JSON.stringify({ error: "taken" }), { status: 409 }));

        fillAndSubmit();

        const link = await screen.findByRole("link", { name: "Sign in instead" });
        expect(link).toHaveAttribute("href", "/sign-in");
        expect(email()).toHaveAccessibleDescription("This email already has an account. Sign in instead");
        expect(email()).toBeInvalid();
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("errorShown", { error: "emailTaken" });

        fireEvent.change(email(), { target: { value: "anna.k@example.com" } });

        await vi.waitFor(() => expect(email()).not.toHaveAccessibleDescription());
    });

    it("answers a failure with an alert, keeps the values and tries again on «Create account»", async () => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify({ error: "busy" }), { status: 502 }));
        vi.stubGlobal("fetch", fetchMock);

        fillAndSubmit();

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Couldn’t reach the server. Check your connection and try again.",
        );
        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("errorShown", { error: "signUpFailed" });
        expect(email()).toHaveValue("anna@example.com");
        expect(password()).toHaveValue("severance");

        fireEvent.click(submit());

        await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
        expect(sessionStore.getState()).toEqual(NO_SESSION);
    });
});
