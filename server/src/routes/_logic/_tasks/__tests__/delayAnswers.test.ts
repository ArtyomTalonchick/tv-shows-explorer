import { Hono } from "hono";
import { delayAnswers } from "../delayAnswers";

describe("delayAnswers", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it.each([
        [0, 100],
        [0.5, 175],
        [1, 250],
    ])("with a random %s, answers after %s ms, not before", async (random, delayMs) => {
        vi.spyOn(Math, "random").mockReturnValue(random);
        const app = new Hono();
        app.use(delayAnswers);
        app.get("/", (context) => context.text("ok"));
        const answered = vi.fn();

        const request = (async () => {
            await app.request("/");
            answered();
        })();
        await vi.advanceTimersByTimeAsync(delayMs - 1);
        expect(answered).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(1);
        await request;

        expect(answered).toHaveBeenCalled();
    });
});
