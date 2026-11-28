import { favoritesDrawerStore } from "./favoritesDrawerStore";

export const openDrawerInStore = (): void => {
    favoritesDrawerStore.setState({ isOpen: true });
};

export const closeDrawerInStore = (): void => {
    favoritesDrawerStore.setState({ isOpen: false });
};
