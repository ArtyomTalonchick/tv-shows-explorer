const NUMBER = new Intl.NumberFormat("en-US");

// The number of events, as the analytics page writes it: «1 event», «248 events», and the thousands set apart by a
// space that does not break the line, «1 204 events».
export const formatEventCount = (count: number): string => {
    if (count === 1) {
        return "1 event";
    }
    return `${NUMBER.format(count).replaceAll(",", " ")} events`;
};
