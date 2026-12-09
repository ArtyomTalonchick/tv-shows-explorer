import { act, renderHook } from "@testing-library/react";
import { useLoading } from "../useLoading";

type Answer = { resolve?: (value: string) => void; reject?: (error: Error) => void };

const waitAction = (answer: Answer): ((id: number) => Promise<string>) =>
    vi.fn(
        () =>
            new Promise<string>((resolve, reject) => {
                answer.resolve = resolve;
                answer.reject = reject;
            }),
    );

describe("useLoading", () => {
    it("is on while the action runs, and answers as the action does", async () => {
        const answer: Answer = {};
        const action = waitAction(answer);
        const { result } = renderHook(() => useLoading(action));
        expect(result.current.isLoading).toBe(false);

        const running = { answer: Promise.resolve("") };
        act(() => {
            running.answer = result.current.run(7);
        });
        expect(result.current.isLoading).toBe(true);
        expect(action).toHaveBeenCalledWith(7);

        await act(async () => answer.resolve?.("done"));
        await expect(running.answer).resolves.toBe("done");
        expect(result.current.isLoading).toBe(false);
    });

    it("goes off when the action rejects, and rejects as it does", async () => {
        const answer: Answer = {};
        const { result } = renderHook(() => useLoading(waitAction(answer)));

        const running = { answer: Promise.resolve("") };
        act(() => {
            running.answer = result.current.run(7);
        });
        await act(async () => {
            answer.reject?.(new Error("offline"));
            await running.answer.catch(() => undefined);
        });

        await expect(running.answer).rejects.toThrow("offline");
        expect(result.current.isLoading).toBe(false);
    });
});
