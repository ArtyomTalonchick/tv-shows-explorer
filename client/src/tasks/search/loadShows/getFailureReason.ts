import { HttpError, type FailureReason } from "@tv-shows-explorer/shared";
import { ZodError } from "zod";

// The server answers 502 when TVmaze did not answer it.
const TVMAZE_FAILED_STATUS = 502;

// Why a request to the server failed, by its error: an answer the client got means the server, a 502 means TVmaze,
// and no answer at all means the connection.
export const getFailureReason = (error: unknown): FailureReason => {
    if (error instanceof HttpError) {
        return error.status === TVMAZE_FAILED_STATUS ? "tvmaze" : "server";
    }
    if (error instanceof ZodError) {
        return "server";
    }
    return "connection";
};
