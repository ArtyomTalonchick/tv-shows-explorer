import { configureApiSession } from "~/lib/api";
import { getAccessToken } from "~/stores/sessionStore";
import { refreshSession } from "./refreshSession";

// Connects `lib/api` to the session: a request of the user goes with the kept access token, and a 401 refreshes the
// session (`refreshSession`). Called once on start, before the first request (`main.tsx`).
export const connectApiToSession = (): void => {
    configureApiSession({ getAccessToken, refreshSession });
};
