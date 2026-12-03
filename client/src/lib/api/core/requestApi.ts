import { fetchJson, type JsonRequestInit } from "@tv-shows-explorer/shared";
import type { z } from "zod";
import { fetchJsonWithSession } from "./session";

// Where the app's server answers: `/api` on the app's own domain. In production Firebase Hosting hands `/api/**` to
// the Cloud Function (`firebase.json`); in development Vite's proxy hands it to the local server.
const API_URL = "/api";

// The options of a request, as `fetchJson` takes them, and whether it is a request of the signed-in user.
type RequestApiInit = JsonRequestInit & {
    withSession?: boolean;
};

// Sends a request to the app's server at `path` (`/health`) and answers its JSON as `schema` reads it. A request of
// the user (`withSession`) goes with their access token and refreshes it on a 401 (`fetchJsonWithSession`). Rejects
// as `fetchJson` does.
export const requestApi = async <S extends z.ZodType>(
    path: string,
    schema: S,
    { withSession = false, ...init }: RequestApiInit = {},
): Promise<z.output<S>> => {
    const url = `${API_URL}${path}`;
    const fetchFn = withSession ? fetchJsonWithSession : fetchJson;
    return await fetchFn(url, schema, init);
};
