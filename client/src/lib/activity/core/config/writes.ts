import type { z } from "zod";
import { setCurrentContext, setSentContext, type ActivityContext } from "../context";
import { activityConfig, type ActivityConfig } from "./activityConfig";

type ConfigureActivityParams<S extends z.ZodType> = Omit<ActivityConfig, "eventSchema" | "sendEvents"> & {
    // The schema of an event of the app; with none, every event is sent.
    eventSchema?: S;
    // Sends a batch of events, as the schema reads them; rejects when it failed.
    sendEvents: (events: z.output<S>[]) => Promise<void>;
    // The context of the first events: the page the tab loaded and the flags of the moment. Nothing is sent for it:
    // it goes whole before the first event.
    context: ActivityContext;
};

// Hands the activity module what it takes from the app (`ActivityConfig`) and the first context, replacing what was
// handed before. Called once on start, before the first event; the module knows no event and no request of its own.
export const configureActivity = <S extends z.ZodType>({
    eventSchema,
    context,
    ...config
}: ConfigureActivityParams<S>): void => {
    activityConfig.current = { ...config, eventSchema: eventSchema ?? null };
    setCurrentContext(context);
    setSentContext(null);
};
