const CLOCK = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

// The time of day of a moment, in ms since the epoch, as the history writes it: «14:02».
export const formatClock = (at: number): string => {
    return CLOCK.format(at);
};
