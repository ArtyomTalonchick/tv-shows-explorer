import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { useStore } from "zustand";
import type { FlagsStatus } from "~/types/FlagsStatus";
import { flagsAdminStore, type FlagsAdminState } from "./flagsAdminStore";

const token = (state: FlagsAdminState): string => state.token;
export const getToken = (): string => token(flagsAdminStore.getState());
export const useToken = (): string => useStore(flagsAdminStore, token);

const status = (state: FlagsAdminState): FlagsStatus => state.status;
export const getStatus = (): FlagsStatus => status(flagsAdminStore.getState());
export const useStatus = (): FlagsStatus => useStore(flagsAdminStore, status);

// The value being saved for the flag, or `undefined` when none is: `null` is a value of a text flag.
const pendingByName =
    <N extends FeatureFlagName>(name: N) =>
    (state: FlagsAdminState): FeatureFlags[N] | undefined =>
        state.pending[name];
export const getPendingByName = <N extends FeatureFlagName>(name: N): FeatureFlags[N] | undefined =>
    pendingByName(name)(flagsAdminStore.getState());
export const usePendingByName = <N extends FeatureFlagName>(name: N): FeatureFlags[N] | undefined =>
    useStore(flagsAdminStore, pendingByName(name));
