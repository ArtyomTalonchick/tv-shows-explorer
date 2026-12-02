import { withViewTransition } from "../withViewTransition";

describe("withViewTransition", () => {
    afterEach(() => {
        Reflect.deleteProperty(document, "startViewTransition");
        Reflect.deleteProperty(window, "ViewTransitionTypeSet");
    });

    it("runs the update at once when the browser has no view transitions", async () => {
        const update = vi.fn();

        await withViewTransition("screen-swap")(update);

        expect(update).toHaveBeenCalledTimes(1);
    });

    it("runs the update inside a view transition of the type", async () => {
        const update = vi.fn();
        const start = vi.fn((options: StartViewTransitionOptions) => {
            void options.update?.();
            expect(update).toHaveBeenCalledTimes(1);
            return { finished: Promise.resolve() };
        });
        Object.defineProperty(document, "startViewTransition", { value: start, configurable: true });
        Object.defineProperty(window, "ViewTransitionTypeSet", { value: class {}, configurable: true });

        await withViewTransition("screen-swap")(update);

        expect(start).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ types: ["screen-swap"] }));
    });
});
