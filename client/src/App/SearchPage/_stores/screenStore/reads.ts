import { useStore } from "zustand";
import { screenStore, type ScreenState } from "./screenStore";

// The hero is shown on start and after the logo, whatever the field holds.
const isStart = (state: ScreenState): boolean => state.isStart;
export const getIsStart = (): boolean => isStart(screenStore.getState());
export const useIsStart = (): boolean => useStore(screenStore, isStart);

// The screens are swapping: the caret of the results field is hidden, as iOS would draw it flying over the animation.
const isSwapping = (state: ScreenState): boolean => state.isSwapping;
export const getIsSwapping = (): boolean => isSwapping(screenStore.getState());
export const useIsSwapping = (): boolean => useStore(screenStore, isSwapping);
