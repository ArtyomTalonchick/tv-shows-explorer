import { Hono } from "hono";
import { requireSignUpOpen } from "./_logic/_tasks/requireSignUpOpen";
import { postUsers } from "./postUsers/postUsers";

// `/api/users`: the accounts. `POST` signs a visitor up, only while the `signUp` flag is on (403 otherwise); there is
// no other request.
// prettier-ignore
export const users = new Hono()
    .post("/", requireSignUpOpen, ...postUsers);
