import type { z } from "zod";
import { fetchJson } from "@tv-shows-explorer/shared";

// The TVmaze API the server asks for shows: https://www.tvmaze.com/api
const TVMAZE_API = "https://api.tvmaze.com";

// Asks TVmaze for `path` and answers its JSON as `schema` reads it. Rejects as `fetchJson` does: on a network error, a
// non-2xx answer (an `HttpError` of 404 when TVmaze has no such thing), an answer `schema` refuses, or when `signal`
// aborts.
export const requestTvmaze = async <S extends z.ZodType>(
    path: string,
    schema: S,
    signal: AbortSignal,
): Promise<z.output<S>> => {
    return await fetchJson(`${TVMAZE_API}${path}`, schema, { signal });
};
