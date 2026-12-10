import { Hono } from "hono";
import { admin } from "./admin/admin";
import { analytics } from "./analytics/analytics";
import { favorites } from "./favorites/favorites";
import { flags } from "./flags/flags";
import { health } from "./health/health";
import { session } from "./session/session";
import { shows } from "./shows/shows";
import { users } from "./users/users";

// The server: the table of the API's paths under `/api`, without listening. Each path is a folder with a table of its
// methods and middleware (`shows/shows.ts`); each method is a handler in a folder of its own, named by its method and
// path (`shows/getShows` is `GET /api/shows`). `index` serves it locally, `function` on Firebase; tests call
// `app.request()`. The site calls it from its own domain — Firebase Hosting in production, Vite's proxy in
// development — so the server needs no CORS.
export const createApp = (): Hono => {
    // prettier-ignore
    return new Hono()
        .basePath("/api")
        .route("/health", health)
        .route("/shows", shows)
        .route("/favorites", favorites)
        .route("/users", users)
        .route("/session", session)
        .route("/flags", flags)
        .route("/analytics", analytics)
        .route("/admin", admin);
};
