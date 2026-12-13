// The kind of device a session ran on, by its `sessionStarted`.
export type HistoryDevice = "desktop" | "phone";

// An event of the history, as a line: when, and what the user did.
export type HistoryLine = {
    key: string;
    // «14:31».
    time: string;
    text: string;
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
