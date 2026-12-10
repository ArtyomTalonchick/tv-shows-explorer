import type { FeatureFlags } from "@tv-shows-explorer/shared";
import { createStore } from "zustand/vanilla";
import type { FlagsStatus } from "~/types/FlagsStatus";

export type FlagsAdminState = {
    // The admin token of the link the page was opened by.
    token: string;
    status: FlagsStatus;
    // The values being saved, by the flag's name: a control shows its value at once, before the server has it.
    pending: Partial<FeatureFlags>;
};

export const flagsAdminStore = createStore<FlagsAdminState>()((): FlagsAdminState => ({
    token: "",
    status: "checking",
    pending: {},
}));
