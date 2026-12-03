import { HttpError } from "@tv-shows-explorer/shared";
import { refreshRequestHandler } from "../refreshRequestHandler";

describe("refreshRequestHandler", () => {
    it("answers what the request answers", async () => {
        await expect(refreshRequestHandler(async () => "session")).resolves.toBe("session");
    });

    it.each([401, 400])("answers null when the server refuses the token with %i", async (status) => {
        await expect(
            refreshRequestHandler(async () => {
                throw new HttpError(status);
            }),
        ).resolves.toBeNull();
    });

    it.each([new HttpError(503), new TypeError("offline")])("rejects when there is no answer: %s", async (error) => {
        await expect(
            refreshRequestHandler(async () => {
                throw error;
            }),
        ).rejects.toBe(error);
    });
});
