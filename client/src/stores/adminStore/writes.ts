import type { AdminStatus } from "~/types/AdminStatus";
import { adminStore } from "./adminStore";

export const setTokenInStore = (token: string): void => {
    adminStore.setState({ token });
};

export const setStatusInStore = (status: AdminStatus): void => {
    adminStore.setState({ status });
};
