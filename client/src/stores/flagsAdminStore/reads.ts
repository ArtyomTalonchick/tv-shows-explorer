import { useStore } from "zustand";
import type { FlagsStatus } from "~/types/FlagsStatus";
import { flagsAdminStore, type FlagsAdminState } from "./flagsAdminStore";

const token = (state: FlagsAdminState): string => state.token;
export const getToken = (): string => token(flagsAdminStore.getState());
export const useToken = (): string => useStore(flagsAdminStore, token);

const status = (state: FlagsAdminState): FlagsStatus => state.status;
export const getStatus = (): FlagsStatus => status(flagsAdminStore.getState());
export const useStatus = (): FlagsStatus => useStore(flagsAdminStore, status);
