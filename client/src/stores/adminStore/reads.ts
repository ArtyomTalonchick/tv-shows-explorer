import { useStore } from "zustand";
import type { AdminStatus } from "~/types/AdminStatus";
import { adminStore, type AdminState } from "./adminStore";

const token = (state: AdminState): string => state.token;
export const getToken = (): string => token(adminStore.getState());
export const useToken = (): string => useStore(adminStore, token);

const status = (state: AdminState): AdminStatus => state.status;
export const getStatus = (): AdminStatus => status(adminStore.getState());
export const useStatus = (): AdminStatus => useStore(adminStore, status);
