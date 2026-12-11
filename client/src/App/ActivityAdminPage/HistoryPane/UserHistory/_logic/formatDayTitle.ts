const DATE = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });

// Whether two moments fall on one day of the local calendar.
const isSameDay = (a: Date, b: Date): boolean => a.toDateString() === b.toDateString();

// The title of a day of the history, by a moment of it and the moment now: «Today · Tue 8 Dec»,
// «Yesterday · Mon 7 Dec», or the date alone for an earlier day, «Sat 28 Nov».
export const formatDayTitle = (at: number, now: number): string => {
    const day = new Date(at);
    const today = new Date(now);
    const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    const date = DATE.format(day);

    if (isSameDay(day, today)) {
        return `Today · ${date}`;
    }
    if (isSameDay(day, yesterday)) {
        return `Yesterday · ${date}`;
    }
    return date;
};
