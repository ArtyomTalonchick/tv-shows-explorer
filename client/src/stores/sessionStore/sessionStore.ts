import type { User } from "@tv-shows-explorer/shared";
import { persist } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

export type SessionState = {
    accessToken: string | null;
    refreshToken: string | null;
    user: User | null;
};

// A guest: no tokens and no user.
export const NO_SESSION = {
    accessToken: null,
    refreshToken: null,
    user: null,
} satisfies SessionState;

// Kept in the browser's storage, so a reload keeps the session.
export const sessionStore = createStore<SessionState>()(
    persist((): SessionState => NO_SESSION, { name: "tv-shows-explorer:session" }),
);
