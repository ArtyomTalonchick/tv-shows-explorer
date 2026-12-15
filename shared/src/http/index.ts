// The transport of both apps: a JSON request that answers as its schema reads it, and the error of a non-2xx answer.
export { HttpError } from "./core/HttpError";
export { fetchJson, type JsonRequestInit } from "./core/fetchJson";
