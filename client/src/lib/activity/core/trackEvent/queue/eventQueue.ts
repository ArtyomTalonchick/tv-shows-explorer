import type { TrackedEvent } from "../../TrackedEvent";

const globalStore = globalThis as typeof globalThis & {
    activityEventQueue?: { current: TrackedEvent[] };
};

// The events not sent yet, the oldest first. It lives on `globalThis`, so the app keeps one queue however its modules
// are loaded.
globalStore.activityEventQueue ??= { current: [] };
export const eventQueue = globalStore.activityEventQueue;
