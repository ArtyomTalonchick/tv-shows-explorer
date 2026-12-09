import { z } from "zod";

// The session of the tab: it lasts while the tab is open, a reload included, and ends when the tab is closed.
// `started` — its start has been tracked.
export const tabSessionSchema = z.object({
    id: z.uuid(),
    started: z.boolean(),
});

export type TabSession = z.infer<typeof tabSessionSchema>;
