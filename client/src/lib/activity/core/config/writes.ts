import type { z } from "zod";
import { activityConfig, type ActivityConfig } from "./activityConfig";

type ConfigureActivityParams<S extends z.ZodType> = Omit<ActivityConfig, "eventSchema" | "sendEvents"> & {
    // The schema of an event of the app; with none, every event is sent.
    eventSchema?: S;
    // Sends a batch of events, as the schema reads them; rejects when it failed.
    sendEvents: (events: z.output<S>[]) => Promise<void>;
};

// Hands the activity module what it takes from the app (`ActivityConfig`), replacing what was handed before. Called once on
// start, before the first event; the module knows no event and no request of its own.
export const configureActivity = <S extends z.ZodType>({
    eventSchema,
    ...config
}: ConfigureActivityParams<S>): void => {
    activityConfig.current = { ...config, eventSchema: eventSchema ?? null };
};
