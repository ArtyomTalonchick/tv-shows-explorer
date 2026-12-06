import { markLateInStore } from "~/stores/searchStore";

// How long an answer may take before the results show that it loads: a faster one replaces them with no skeletons
// between. Tuned by hand, with the network throttled in DevTools.
const LATE_ANSWER_DELAY = 200;

// Marks the answer late: once it has taken too long, by `showLate`, which shows the change; or, `atOnce`, straight
// into the store. Gives back what stops the timer: called as soon as the answer is here, so the answer does not meet
// the skeletons on its way.
export const startLateTimer = (atOnce: boolean, showLate: () => void): (() => void) => {
    if (atOnce) {
        markLateInStore();
        return () => {};
    }
    const timer = setTimeout(showLate, LATE_ANSWER_DELAY);
    return () => clearTimeout(timer);
};
