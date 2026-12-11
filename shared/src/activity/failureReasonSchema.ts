import { z } from "zod";

// Why a request of the app failed, as an event tells it: no connection, TVmaze did not answer the server, or the
// server failed or answered what the client cannot read.
export const failureReasonSchema = z.enum(["connection", "tvmaze", "server"]);

export type FailureReason = z.infer<typeof failureReasonSchema>;
