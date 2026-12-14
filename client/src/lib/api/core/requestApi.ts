import { fetchJson, type JsonRequestInit } from "@tv-shows-explorer/shared";
import type { z } from "zod";
import { fetchJsonWithSession } from "./session";

// Where the app's server answers: `/api` on the app's own domain. In production Firebase Hosting hands `/api/**` to
// the Cloud Function (`firebase.json`); in development Vite's proxy hands it to the local server.
const API_URL = "/api";

// The fields of the query of a request, each with its value; a field with `null` is left out.
type RequestQuery = Record<string, string | number | null>;

// The options of a request, as `fetchJson` takes them, the query of its address, and whether it is a request of the
// signed-in user.
type RequestApiInit = JsonRequestInit & {
    query?: RequestQuery;
    withSession?: boolean;
};

// The query of the address, from `?`, with the fields that have a value; empty when none has.
const formatQuery = (query: RequestQuery): string => {
    const given = Object.entries(query).flatMap(([name, value]) => (value === null ? [] : [[name, String(value)]]));
    if (given.length === 0) {
        return "";
    }
    return `?${new URLSearchParams(given)}`;
};

// Sends a request to the app's server at `path` (`/health`), with the query given, and answers its JSON as `schema`
// reads it. A request of the user (`withSession`) goes with their access token and refreshes it on a 401
// (`fetchJsonWithSession`). Rejects as `fetchJson` does.
export const requestApi = async <S extends z.ZodType>(
    path: string,
    schema: S,
    { query = {}, withSession = false, ...init }: RequestApiInit = {},
): Promise<z.output<S>> => {
    const url = `${API_URL}${path}${formatQuery(query)}`;
    const fetchFn = withSession ? fetchJsonWithSession : fetchJson;
    return await fetchFn(url, schema, init);
};
