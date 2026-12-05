import { getRequestListener } from "@hono/node-server";
import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import { createApp } from "./routes/createApp";

// The secret that signs the tokens, kept in Firebase (`firebase functions:secrets:set JWT_SECRET`); bound to the
// function, it is the `JWT_SECRET` environment variable the server reads, as `server/.env` gives it locally.
const jwtSecret = defineSecret("JWT_SECRET");
// The token that opens the writes of the feature flags (`firebase functions:secrets:set FLAGS_TOKEN`), bound the same
// way: the `FLAGS_TOKEN` environment variable.
const flagsToken = defineSecret("FLAGS_TOKEN");

// The server on Firebase: one Cloud Function, `https://us-central1-tv-shows-explorer.cloudfunctions.net/server`, that
// answers every path of the app (`…/server/api/shows`). Named `server`, not `api`, so the path does not read
// `/api/api`. The site reaches it through Firebase Hosting, which hands `/api/**` to it with the path unchanged
// (`firebase.json`): the function sees `/api/shows` either way. The region is next to the Firestore database
// (`nam5`, the US); at most 2 instances, so a burst of traffic cannot run up the bill. `getRequestListener` reads the body Firebase has already parsed (`rawBody`).
export const server = onRequest(
    { region: "us-central1", maxInstances: 2, secrets: [jwtSecret, flagsToken] },
    getRequestListener(createApp().fetch),
);
