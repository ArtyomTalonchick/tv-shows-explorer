// The kind of device a session ran on, by its `sessionStarted`.
export type HistoryDevice = "desktop" | "phone";

// What an event says, as a line of the history: «Clicked *Favorite toggle* · place: card».
export type EventDescription = {
    // What happened: «Clicked», «Context changed».
    text: string;
    // The name the event is about — a control, an error — in words, shown in italics; null when it names none.
    term: string | null;
    // The fields of the payload, «genre: Drama, page: 2», shown muted; null when there are none.
    detail: string | null;
};

// An event of the history, as a line: when, and what the user did.
export type HistoryLine = EventDescription & {
    key: string;
    // «14:31».
    time: string;
};

// A session of the history: its events, newest first.
export type HistorySession = {
    key: string;
    // From its first event to its last, «14:02 – 14:31»; one time for a session of one event.
    time: string;
    // Null until its `sessionStarted` is loaded.
    device: HistoryDevice | null;
    // Where the app ran, «Phone · in the browser»; null until the start of the session is loaded.
    place: string | null;
    lines: HistoryLine[];
};

// A day of the history: the sessions that started on it, newest first.
export type HistoryDay = {
    key: string;
    // «Today · Tue 8 Dec», «Yesterday · Mon 7 Dec» or «Sat 28 Nov».
    title: string;
    sessions: HistorySession[];
};
