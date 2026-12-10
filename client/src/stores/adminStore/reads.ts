import { useStore } from "zustand";
import { adminStore, type AdminState } from "./adminStore";

const token = (state: AdminState): string => state.token;
export const getToken = (): string => token(adminStore.getState());
export const useToken = (): string => useStore(adminStore, token);
