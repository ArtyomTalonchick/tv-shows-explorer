const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

const TIME = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
const DAY = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const DAY_OF_YEAR = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

// The start of the day `daysBefore` days before the one of `time`, in local time, in ms since the epoch.
const startOfDay = (time: number, daysBefore = 0): number => {
    const day = new Date(time);
    day.setDate(day.getDate() - daysBefore);
    return day.setHours(0, 0, 0, 0);
};

// When a user was last active, as near as it helps: «5 min ago» within the hour, then «today, 14:02»,
// «yesterday, 21:40», «3 Dec», and «28 Nov 2025» in another year.
export const formatLastActivity = (lastAt: number, now: number): string => {
    const ago = now - lastAt;
    if (ago < MINUTE) {
        return "just now";
    }
    if (ago < HOUR) {
        return `${Math.floor(ago / MINUTE)} min ago`;
    }
    if (lastAt >= startOfDay(now)) {
        return `today, ${TIME.format(lastAt)}`;
    }
    if (lastAt >= startOfDay(now, 1)) {
        return `yesterday, ${TIME.format(lastAt)}`;
    }
    const sameYear = new Date(lastAt).getFullYear() === new Date(now).getFullYear();
    return (sameYear ? DAY : DAY_OF_YEAR).format(lastAt);
};
