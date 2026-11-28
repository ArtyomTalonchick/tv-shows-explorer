import type { SessionResponse } from "@tv-shows-explorer/shared";
import { NO_SESSION, sessionStore } from "./sessionStore";

// Keeps the server's answer: the tokens and the user.
export const setSessionInStore = ({ accessToken, refreshToken, user }: SessionResponse): void => {
    sessionStore.setState({ accessToken, refreshToken, user });
};

// The user is signed out: a guest again.
export const forgetSessionInStore = (): void => {
    sessionStore.setState(NO_SESSION);
};
