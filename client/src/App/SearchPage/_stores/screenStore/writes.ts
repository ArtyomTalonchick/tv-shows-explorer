import { screenStore } from "./screenStore";

// The hero comes back.
export const showStartInStore = (): void => {
    screenStore.setState({ isStart: true });
};

// The results screen takes the hero's place, while the screens swap.
export const startSwapInStore = (): void => {
    screenStore.setState({ isStart: false, isSwapping: true });
};

export const endSwapInStore = (): void => {
    screenStore.setState({ isSwapping: false });
};
