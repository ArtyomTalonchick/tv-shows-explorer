type RepeatState = {
    timer: ReturnType<typeof setInterval> | undefined;
};

// Calls `run` every `interval` ms while the page is visible: nothing runs while it is hidden, and a page shown again
// runs it at once. A failed run waits for the next one. The returned function stops it.
export const repeatWhileVisible = (run: () => Promise<void>, interval: number): (() => void) => {
    const state: RepeatState = { timer: undefined };

    const runOnce = async (): Promise<void> => {
        try {
            await run();
        } catch {
            // The next run is the retry.
        }
    };

    const update = (): void => {
        clearInterval(state.timer);
        state.timer = undefined;
        if (document.visibilityState === "visible") {
            void runOnce();
            state.timer = setInterval(() => void runOnce(), interval);
        }
    };

    document.addEventListener("visibilitychange", update);
    update();

    return (): void => {
        document.removeEventListener("visibilitychange", update);
        clearInterval(state.timer);
    };
};
