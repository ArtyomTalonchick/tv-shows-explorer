import type { User } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import { sessionStore, type SessionState } from "./sessionStore";

// The tokens of the signed-in user; `null` for a guest.
const accessToken = (state: SessionState): string | null => state.accessToken;
export const getAccessToken = (): string | null => accessToken(sessionStore.getState());
export const useAccessToken = (): string | null => useStore(sessionStore, accessToken);

const refreshToken = (state: SessionState): string | null => state.refreshToken;
export const getRefreshToken = (): string | null => refreshToken(sessionStore.getState());
export const useRefreshToken = (): string | null => useStore(sessionStore, refreshToken);

// The signed-in user; `null` for a guest.
const user = (state: SessionState): User | null => state.user;
export const getUser = (): User | null => user(sessionStore.getState());
export const useUser = (): User | null => useStore(sessionStore, user);

const isSignedIn = (state: SessionState): boolean => state.user !== null;
export const getIsSignedIn = (): boolean => isSignedIn(sessionStore.getState());
export const useIsSignedIn = (): boolean => useStore(sessionStore, isSignedIn);

// The signed-in user's email; `null` for a guest.
const email = (state: SessionState): string | null => state.user?.email ?? null;
export const getEmail = (): string | null => email(sessionStore.getState());
export const useEmail = (): string | null => useStore(sessionStore, email);
