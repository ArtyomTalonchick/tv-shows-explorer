import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { checkGoogleCredentials } from "./_logic/_tasks/checkGoogleCredentials";
import { delayAnswers } from "./routes/_logic/_tasks/delayAnswers";
import { createApp } from "./routes/createApp";

const PORT = Number(process.env.PORT ?? 4310);

// The local server uses the real Firestore, so it does not start without the credentials to reach it.
const problem = await checkGoogleCredentials();
if (problem !== null) {
    console.error(`The server cannot reach Firestore. ${problem}`);
    process.exit(1);
}

// Locally the answers wait as long as the deployed server takes; tests and the function on Firebase answer at once.
const app = new Hono().use(delayAnswers).route("/", createApp());

serve({ fetch: app.fetch, port: PORT }, (info) => {
    console.log(`Server listening on http://localhost:${info.port}`);
});
