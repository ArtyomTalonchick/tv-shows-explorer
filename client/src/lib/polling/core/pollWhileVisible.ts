type PollingState = {
    timer: ReturnType<typeof setInterval> | undefined;
};

// Calls `poll` every `interval` ms while the tab is visible: a hidden tab is not polled, and a tab shown again is
// polled at once. The returned function stops it.
export const pollWhileVisible = (poll: () => void, interval: number): (() => void) => {
    const state: PollingState = { timer: undefined };

    const update = (): void => {
        clearInterval(state.timer);
        state.timer = undefined;
        if (document.visibilityState === "visible") {
            poll();
            state.timer = setInterval(poll, interval);
        }
    };

    document.addEventListener("visibilitychange", update);
    update();

    return (): void => {
        document.removeEventListener("visibilitychange", update);
        clearInterval(state.timer);
    };
};
