import { startViewTransition } from "../startViewTransition";

// jsdom has no View Transitions API; a test adds what it needs, and removes it after.
const addApi = (start: (options: StartViewTransitionOptions) => { finished: Promise<void> }): void => {
    Object.defineProperty(document, "startViewTransition", { value: start, configurable: true });
};
const addTypes = (): void => {
    Object.defineProperty(window, "ViewTransitionTypeSet", { value: class {}, configurable: true });
};

describe("startViewTransition", () => {
    afterEach(() => {
        Reflect.deleteProperty(document, "startViewTransition");
        Reflect.deleteProperty(window, "ViewTransitionTypeSet");
    });

    it("runs the update at once when the browser has no view transitions", async () => {
        const update = vi.fn();

        await startViewTransition("screen-swap", update);

        expect(update).toHaveBeenCalledTimes(1);
    });

    it("runs the update at once when the browser has view transitions but not their types", async () => {
        const start = vi.fn(() => ({ finished: Promise.resolve() }));
        addApi(start);
        const update = vi.fn();

        await startViewTransition("screen-swap", update);

        expect(start).not.toHaveBeenCalled();
        expect(update).toHaveBeenCalledTimes(1);
    });

    it("runs the update inside a view transition of the type and resolves when it has finished", async () => {
        const update = vi.fn();
        const start = vi.fn((options: StartViewTransitionOptions) => {
            expect(update).not.toHaveBeenCalled();
            void options.update?.();
            return { finished: Promise.resolve() };
        });
        addApi(start);
        addTypes();

        await startViewTransition("screen-swap", update);

        expect(start).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ types: ["screen-swap"] }));
        expect(update).toHaveBeenCalledTimes(1);
    });
    it("starts a transition only once the running one has finished", async () => {
        const finishes: (() => void)[] = [];
        const start = vi.fn((options: StartViewTransitionOptions) => {
            void options.update?.();
            return { finished: new Promise<void>((resolve) => finishes.push(resolve)) };
        });
        addApi(start);
        addTypes();
        const first = vi.fn();
        const second = vi.fn();

        const firstDone = startViewTransition("genre-change", first);
        const secondDone = startViewTransition("results-change", second);
        await vi.waitFor(() => expect(start).toHaveBeenCalledTimes(1));
        await Promise.resolve();

        expect(first).toHaveBeenCalledTimes(1);
        expect(second).not.toHaveBeenCalled();

        finishes[0]?.();
        await firstDone;
        await vi.waitFor(() => expect(second).toHaveBeenCalledTimes(1));
        expect(start).toHaveBeenLastCalledWith(expect.objectContaining({ types: ["results-change"] }));

        finishes[1]?.();
        await secondDone;
    });

    it("starts the next transition when the running one has failed", async () => {
        const start = vi.fn((options: StartViewTransitionOptions) => {
            void options.update?.();
            return {
                finished:
                    start.mock.calls.length === 1 ? Promise.reject(new Error("update failed")) : Promise.resolve(),
            };
        });
        addApi(start);
        addTypes();
        const next = vi.fn();

        await expect(startViewTransition("genre-change", vi.fn())).rejects.toThrow("update failed");
        await startViewTransition("genre-change", next);

        expect(next).toHaveBeenCalledTimes(1);
    });
});
