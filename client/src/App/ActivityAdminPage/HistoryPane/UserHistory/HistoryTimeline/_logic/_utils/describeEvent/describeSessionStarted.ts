import type { EventDescription } from "../../../types";

// A session started: the head of the session already tells the device.
export const describeSessionStarted = (): EventDescription => {
    return { text: "Session started", term: null, detail: null };
};
