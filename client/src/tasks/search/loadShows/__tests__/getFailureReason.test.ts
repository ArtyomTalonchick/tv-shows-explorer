import { HttpError } from "@tv-shows-explorer/shared";
import { z } from "zod";
import { getFailureReason } from "../getFailureReason";

const zodError = z.number().safeParse("12").error;

describe("getFailureReason", () => {
    it.each([
        ["a 502 of the server", new HttpError(502), "tvmaze"],
        ["another status of the server", new HttpError(500), "server"],
        ["an answer the client cannot read", zodError, "server"],
        ["a request that got no answer", new TypeError("Failed to fetch"), "connection"],
    ])("names %s", (_, error, expected) => {
        expect(getFailureReason(error)).toBe(expected);
    });
});
