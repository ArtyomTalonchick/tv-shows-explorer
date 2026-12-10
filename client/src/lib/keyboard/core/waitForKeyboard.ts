// Resolves once the on-screen keyboard has opened — the visual viewport resizes for it — or after `timeout` ms, when
// none comes (a hardware keyboard, a desktop). Without the Visual Viewport API it resolves at once.
export const waitForKeyboard = async (timeout: number): Promise<void> => {
    const viewport = window.visualViewport;
    if (!viewport) {
        return;
    }

    // Ends the wait whichever comes first: it removes the listener and clears the timer.
    const waiting = new AbortController();
    await new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, timeout);
        waiting.signal.addEventListener("abort", () => clearTimeout(timer));
        viewport.addEventListener("resize", () => resolve(), { signal: waiting.signal });
    });
    waiting.abort();
};
