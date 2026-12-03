import "@testing-library/jest-dom/vitest";
import { connectApiToSession } from "~/tasks/session/connectApiToSession";

// The requests of the user go as in the app (`main.tsx`).
connectApiToSession();

// jsdom has no ResizeObserver; Chakra's menus and popovers watch their size with it to place themselves.
class ResizeObserverStub {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
}
globalThis.ResizeObserver ??= ResizeObserverStub;
