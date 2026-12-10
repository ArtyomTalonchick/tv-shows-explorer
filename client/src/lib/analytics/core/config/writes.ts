import type { z } from "zod";
import { analyticsConfig, type AnalyticsConfig } from "./analyticsConfig";

type ConfigureAnalyticsParams<S extends z.ZodType> = Omit<AnalyticsConfig, "eventSchema" | "sendEvents"> & {
    // The schema of an event of the app; with none, every event is sent.
    eventSchema?: S;
    // Sends a batch of events, as the schema reads them; rejects when it failed.
    sendEvents: (events: z.output<S>[]) => Promise<void>;
};

// Hands the analytics what it takes from the app (`AnalyticsConfig`), replacing what was handed before. Called once on
// start, before the first event; the module knows no event and no request of its own.
export const configureAnalytics = <S extends z.ZodType>({
    eventSchema,
    ...config
}: ConfigureAnalyticsParams<S>): void => {
    analyticsConfig.current = { ...config, eventSchema: eventSchema ?? null };
};
