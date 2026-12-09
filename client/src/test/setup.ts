import "@testing-library/jest-dom/vitest";
import { connectFeatureFlags } from "~/tasks/flags/connectFeatureFlags";
import { connectApiToSession } from "~/tasks/session/connectApiToSession";

// The requests of the user and the flags go as in the app (`main.tsx`).
connectApiToSession();
connectFeatureFlags();

// jsdom has no ResizeObserver; Chakra's menus and popovers watch their size with it to place themselves.
class ResizeObserverStub {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
}
globalThis.ResizeObserver ??= ResizeObserverStub;
