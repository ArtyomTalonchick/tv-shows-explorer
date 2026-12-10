import { Hono } from "hono";
import { requireAdminToken } from "~/tasks/admin/requireAdminToken/requireAdminToken";
import { getAdminToken } from "./getAdminToken/getAdminToken";

// `/api/admin`: what the admin area asks of its own, apart from the data of its pages. Every route needs the admin
// token in `X-Admin-Token`, 403 without it, named on its own line as in `flags.ts`.
// prettier-ignore
export const admin = new Hono()
    .get("/token", requireAdminToken("header"), getAdminToken);
