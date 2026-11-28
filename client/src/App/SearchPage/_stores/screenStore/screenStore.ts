import { createStore } from "zustand/vanilla";

export type ScreenState = {
    isStart: boolean;
    isSwapping: boolean;
};

export const screenStore = createStore<ScreenState>()(() => ({
    isStart: true,
    isSwapping: false,
}));
