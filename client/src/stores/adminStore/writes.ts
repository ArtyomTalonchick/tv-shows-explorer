import { adminStore } from "./adminStore";

export const setTokenInStore = (token: string): void => {
    adminStore.setState({ token });
};
