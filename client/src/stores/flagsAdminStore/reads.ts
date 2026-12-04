import { useStore } from "zustand";
import type { FlagsStatus } from "~/types/FlagsStatus";
import { flagsAdminStore, type FlagsAdminState } from "./flagsAdminStore";

const status = (state: FlagsAdminState): FlagsStatus => state.status;
export const getStatus = (): FlagsStatus => status(flagsAdminStore.getState());
export const useStatus = (): FlagsStatus => useStore(flagsAdminStore, status);
