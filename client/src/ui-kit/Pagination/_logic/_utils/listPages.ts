// A page button: its number, from 1, and whether it is the current page.
export type PageItem = {
    number: number;
    isCurrent: boolean;
};

// Every page gets a button, so the «…» gap of design/library is not built yet.
export const listPages = (pageCount: number, page: number): PageItem[] => {
    return Array.from({ length: pageCount }, (_, index) => ({ number: index + 1, isCurrent: index + 1 === page }));
};
