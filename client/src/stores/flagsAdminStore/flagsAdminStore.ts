import { createStore } from "zustand/vanilla";
import type { FlagsStatus } from "~/types/FlagsStatus";

export type FlagsAdminState = {
    // The flags token of the link the page was opened by.
    token: string;
    status: FlagsStatus;
};

export const flagsAdminStore = createStore<FlagsAdminState>()((): FlagsAdminState => ({
    token: "",
    status: "checking",
}));
