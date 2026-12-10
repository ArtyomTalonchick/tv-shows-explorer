import { createStore } from "zustand/vanilla";

export type AdminState = {
    // The admin token of the link an admin page was opened by: every admin page sends it with its requests.
    token: string;
};

export const adminStore = createStore<AdminState>()((): AdminState => ({
    token: "",
}));
