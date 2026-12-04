import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import type { FlagsStatus } from "~/types/FlagsStatus";
import { flagsAdminStore } from "./flagsAdminStore";

export const setTokenInStore = (token: string): void => {
    flagsAdminStore.setState({ token });
};

export const setStatusInStore = (status: FlagsStatus): void => {
    flagsAdminStore.setState({ status });
};

// Replaces the value being saved for the flag.
export const setPendingInStore = <N extends FeatureFlagName>(name: N, value: FeatureFlags[N]): void => {
    flagsAdminStore.setState(({ pending }) => ({ pending: { ...pending, [name]: value } }));
};

// A flag with no value being saved changes nothing.
export const forgetPendingInStore = (name: FeatureFlagName): void => {
    flagsAdminStore.setState(({ pending }) => {
        const rest = { ...pending };
        delete rest[name];
        return { pending: rest };
    });
};
