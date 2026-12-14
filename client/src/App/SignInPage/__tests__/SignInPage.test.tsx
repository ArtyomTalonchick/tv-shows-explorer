import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { SessionResponse } from "@tv-shows-explorer/shared";
import { trackEvent } from "~/lib/activity";
import { useFeatureFlag } from "~/lib/featureFlags";
import { NO_SESSION, sessionStore } from "~/stores/sessionStore/sessionStore";
import { Provider } from "~/App/Provider/Provider";
import { SignInPage } from "../SignInPage";

vi.mock("~/lib/featureFlags", () => ({ useFeatureFlag: vi.fn() }));
vi.mock("~/lib/activity", async (importOriginal) => ({
    ...(await importOriginal<typeof import("~/lib/activity")>()),
    trackEvent: vi.fn(),
}));

const SESSION: SessionResponse = {
    accessToken: "access",
    refreshToken: "refresh",
    user: { id: "u1", email: "anna@example.com" },
};

// An answer the test sends when it says so.
const deferred = () => {
    const callbacks: { respond: (response: Response) => void } = { respond: () => {} };
    const promise = new Promise<Response>((resolve) => {
        callbacks.respond = resolve;
    });
    return { promise, ...callbacks };
};

const email = (): HTMLElement => screen.getByLabelText("Email");
const password = (): HTMLElement => screen.getByLabelText("Password");

const renderPage = (): void => {
    render(
        <Provider>
            <SignInPage />
        </Provider>,
    );
};

const fillAndSubmit = (): void => {
    fireEvent.change(email(), { target: { value: "anna@example.com" } });
    fireEvent.change(password(), { target: { value: "severance" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
};

describe("SignInPage", () => {
    beforeEach(() => {
        sessionStore.setState(NO_SESSION);
        vi.mocked(useFeatureFlag).mockReturnValue(true);
        renderPage();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.clearAllMocks();
    });

    it("leads to the sign-up while sign-up is open, and not while it is closed", () => {
        expect(screen.getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/sign-up");

        cleanup();
        vi.mocked(useFeatureFlag).mockReturnValue(false);
        renderPage();

        expect(screen.queryByRole("link", { name: "Sign up" })).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
    });

    it("marks «Sign in» for the activity", () => {
        expect(screen.getByRole("button", { name: "Sign in" })).toHaveAttribute("data-activity", "signIn");
    });

    it("checks the fields on «Sign in», sends nothing while one is wrong and drops an error once right", async () => {
        const fetchMock = vi.fn();
        vi.stubGlobal("fetch", fetchMock);

        expect(screen.queryByText("Enter your password")).not.toBeInTheDocument();
        fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

        expect(await screen.findByText("Enter an email like name@example.com")).toBeInTheDocument();
        expect(email()).toHaveAccessibleDescription("Enter an email like name@example.com");
        expect(password()).toHaveAccessibleDescription("Enter your password");
        expect(email()).toBeInvalid();
        expect(email()).toHaveFocus();
        expect(fetchMock).not.toHaveBeenCalled();

        fireEvent.change(email(), { target: { value: "anna@example.com" } });

        await vi.waitFor(() => expect(email()).not.toHaveAccessibleDescription());
        expect(email()).toBeValid();
    });

    it("disables the form while the request is on its way, then signs the user in", async () => {
        const answer = deferred();
        vi.stubGlobal("fetch", () => answer.promise);

        fillAndSubmit();

        expect(await screen.findByRole("button", { name: "Signing in…" })).toBeDisabled();
        expect(email()).toBeDisabled();
        expect(password()).toBeDisabled();
        expect(screen.getByRole("button", { name: "Show password" })).toBeDisabled();

        answer.respond(new Response(JSON.stringify(SESSION)));

        await vi.waitFor(() => expect(sessionStore.getState()).toEqual(SESSION));
        expect(trackEvent).not.toHaveBeenCalled();
    });

    it.each([
        [401, "Wrong email or password.", "wrongCredentials"],
        [502, "Couldn’t reach the server. Check your connection and try again.", "signInFailed"],
    ] as const)(
        "answers %i with an alert, reports it, keeps the values and tries again",
        async (status, text, error) => {
            const fetchMock = vi.fn(async () => new Response(JSON.stringify({ error: "no" }), { status }));
            vi.stubGlobal("fetch", fetchMock);

            fillAndSubmit();

            expect(await screen.findByRole("alert")).toHaveTextContent(text);
            expect(trackEvent).toHaveBeenCalledExactlyOnceWith("errorShown", { error });
            expect(email()).toHaveValue("anna@example.com");
            expect(password()).toHaveValue("severance");
            expect(email()).toBeEnabled();

            fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

            await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
            expect(sessionStore.getState()).toEqual(NO_SESSION);
        },
    );
});
