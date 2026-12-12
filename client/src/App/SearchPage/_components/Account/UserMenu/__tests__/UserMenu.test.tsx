import { fireEvent, render, screen } from "@testing-library/react";
import type { SessionResponse } from "@tv-shows-explorer/shared";
import { NO_SESSION, sessionStore } from "~/stores/sessionStore/sessionStore";
import { Provider } from "~/App/Provider/Provider";
import { UserMenu } from "../UserMenu";

const SESSION: SessionResponse = {
    accessToken: "access",
    refreshToken: "refresh",
    user: { id: "u1", email: "anna@example.com" },
};

const trigger = (): HTMLElement => screen.getByRole("button", { name: "anna@example.com" });

describe("UserMenu", () => {
    beforeEach(() => {
        sessionStore.setState(SESSION);
        render(
            <Provider>
                <UserMenu />
            </Provider>,
        );
    });

    it("shows only the user's first letter, named by the email, and keeps the email for the panel", () => {
        expect(trigger()).toHaveTextContent(/^a$/);
        expect(trigger()).toHaveAttribute("aria-haspopup", "menu");
        expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });

    it("opens the full email and «Sign out», marked for tracking, which signs the user out", async () => {
        fireEvent.click(trigger());

        const menu = await screen.findByRole("menu");
        expect(menu).toHaveTextContent("Signed in as");
        expect(menu).toHaveTextContent("anna@example.com");

        const signOutItem = screen.getByRole("menuitem", { name: "Sign out" });
        expect(signOutItem).toHaveAttribute("data-activity", "signOut");
        fireEvent.click(signOutItem);

        await vi.waitFor(() => expect(sessionStore.getState()).toEqual(NO_SESSION));
    });

    it("closes on Escape", async () => {
        fireEvent.click(trigger());
        const menu = await screen.findByRole("menu");

        fireEvent.keyDown(menu, { key: "Escape" });

        await vi.waitFor(() => expect(trigger()).toHaveAttribute("aria-expanded", "false"));
        expect(sessionStore.getState()).toEqual(SESSION);
    });
});
