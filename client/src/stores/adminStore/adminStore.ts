import { createStore } from "zustand/vanilla";
import type { AdminStatus } from "~/types/AdminStatus";

export type AdminState = {
    // The admin token of the link an admin page was opened by: every admin page sends it with its requests.
    token: string;
    status: AdminStatus;
};

export const adminStore = createStore<AdminState>()((): AdminState => ({
    token: "",
    status: "checking",
}));
