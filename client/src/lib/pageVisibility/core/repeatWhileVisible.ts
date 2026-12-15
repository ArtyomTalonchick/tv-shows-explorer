type RepeatState = {
    timer: ReturnType<typeof setInterval> | undefined;
};

// Calls `run` every `interval` ms while the page is visible: nothing runs while it is hidden, and a page shown again
// runs it at once. The returned function stops it.
export const repeatWhileVisible = (run: () => void, interval: number): (() => void) => {
    const state: RepeatState = { timer: undefined };

    const update = (): void => {
        clearInterval(state.timer);
        state.timer = undefined;
        if (document.visibilityState === "visible") {
            run();
            state.timer = setInterval(run, interval);
        }
    };

    document.addEventListener("visibilitychange", update);
    update();

    return (): void => {
        document.removeEventListener("visibilitychange", update);
        clearInterval(state.timer);
    };
};
