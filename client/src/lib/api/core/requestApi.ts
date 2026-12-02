import { fetchJson, type JsonRequestInit } from "@tv-shows-explorer/shared";
import type { z } from "zod";

// Where the app's server answers: `/api` on the app's own domain. In production Firebase Hosting hands `/api/**` to
// the Cloud Function (`firebase.json`); in development Vite's proxy hands it to the local server.
const API_URL = "/api";

// Sends a request to the app's server at `path` (`/health`) and answers its JSON as `schema` reads it. Rejects as
// `fetchJson` does.
export const requestApi = async <S extends z.ZodType>(
    path: string,
    schema: S,
    init: JsonRequestInit = {},
): Promise<z.output<S>> => {
    return await fetchJson(`${API_URL}${path}`, schema, init);
};
