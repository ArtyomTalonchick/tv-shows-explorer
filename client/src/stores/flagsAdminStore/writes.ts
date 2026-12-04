import type { FlagsStatus } from "~/types/FlagsStatus";
import { flagsAdminStore } from "./flagsAdminStore";

export const setTokenInStore = (token: string): void => {
    flagsAdminStore.setState({ token });
};

export const setStatusInStore = (status: FlagsStatus): void => {
    flagsAdminStore.setState({ status });
};
