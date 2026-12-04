import { createStore } from "zustand/vanilla";
import type { FlagsStatus } from "~/types/FlagsStatus";

export type FlagsAdminState = {
    status: FlagsStatus;
};

export const flagsAdminStore = createStore<FlagsAdminState>()((): FlagsAdminState => ({
    status: "checking",
}));
