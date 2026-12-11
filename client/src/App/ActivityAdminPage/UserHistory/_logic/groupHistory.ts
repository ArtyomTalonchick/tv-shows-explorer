import type { ActivityEvent } from "@tv-shows-explorer/shared";
import type { HistoryDay, HistoryLine, HistorySession } from "../types";
import { describeEvent } from "./describeEvent";
import { formatClock } from "./formatClock";
import { formatDayTitle } from "./formatDayTitle";
import { formatSessionPlace } from "./formatSessionPlace";

type SessionStarted = Extract<ActivityEvent, { name: "sessionStarted" }>;

// The events of one session, newest first: a session has one at least.
type SessionEvents = [ActivityEvent, ...ActivityEvent[]];

// A session with the day it belongs to: the day of its first event, even when it ran past midnight.
type DatedSession = {
    session: HistorySession;
    dayKey: string;
    // A moment of that day, to title it.
    dayAt: number;
};

const isSessionStarted = (event: ActivityEvent): event is SessionStarted => event.name === "sessionStarted";

// Puts the event in the list of its session; a new session goes last, so the sessions keep the order of their latest
// event.
const addToSession = (sessions: Map<string, SessionEvents>, event: ActivityEvent): Map<string, SessionEvents> => {
    const events = sessions.get(event.sessionId);
    sessions.set(event.sessionId, events ? [...events, event] : [event]);
    return sessions;
};

const toLine = (event: ActivityEvent, index: number): HistoryLine => ({
    key: `${event.at}-${index}`,
    time: formatClock(event.at),
    text: describeEvent(event),
});

const toDatedSession = (events: SessionEvents): DatedSession => {
    const [last] = events;
    const first = events.at(-1) ?? last;
    const from = formatClock(first.at);
    const to = formatClock(last.at);
    const started = events.find(isSessionStarted) ?? null;

    const session: HistorySession = {
        key: last.sessionId,
        time: from === to ? from : `${from} – ${to}`,
        device: started?.payload.device ?? null,
        place: formatSessionPlace({ sessionId: last.sessionId, userId: last.userId, started }),
        lines: events.map(toLine),
    };
    return { session, dayKey: new Date(first.at).toDateString(), dayAt: first.at };
};

// Puts a session in the list of its day, as a callback of `reduce`.
type AddToDay = (days: Map<string, HistoryDay>, dated: DatedSession) => Map<string, HistoryDay>;

// Puts the session in its day; `now` titles today and yesterday.
const addToDay =
    (now: number): AddToDay =>
    (days, { session, dayKey, dayAt }) => {
        const day = days.get(dayKey) ?? { key: dayKey, title: formatDayTitle(dayAt, now), sessions: [] };
        days.set(dayKey, { ...day, sessions: [...day.sessions, session] });
        return days;
    };

// The history of events read newest first: the days, the sessions of each day and the events of each session, newest
// first everywhere.
export const groupHistory = (events: ActivityEvent[], now: number): HistoryDay[] => {
    const sessions = events.reduce(addToSession, new Map<string, SessionEvents>());
    const days = [...sessions.values()].map(toDatedSession).reduce(addToDay(now), new Map<string, HistoryDay>());
    return [...days.values()];
};
