import { act, renderHook } from "@testing-library/react";
import type { SessionResponse } from "@tv-shows-explorer/shared";
import { NO_SESSION, sessionStore } from "../sessionStore";
import { getEmail, getIsSignedIn, useIsSignedIn } from "../reads";

const SESSION: SessionResponse = {
    accessToken: "access",
    refreshToken: "refresh",
    user: { id: "u1", email: "anna@example.com" },
};

describe("sessionStore reads", () => {
    beforeEach(() => {
        sessionStore.setState(NO_SESSION);
    });

    it("tells a guest from a signed-in user and follows the session", () => {
        const { result } = renderHook(() => useIsSignedIn());
        expect(result.current).toBe(false);
        expect(getIsSignedIn()).toBe(false);

        act(() => sessionStore.setState(SESSION));
        expect(result.current).toBe(true);
        expect(getIsSignedIn()).toBe(true);

        act(() => sessionStore.setState(NO_SESSION));
        expect(result.current).toBe(false);
    });

    it("gives the user's email, and null for a guest", () => {
        expect(getEmail()).toBeNull();

        sessionStore.setState(SESSION);
        expect(getEmail()).toBe("anna@example.com");
    });
});
