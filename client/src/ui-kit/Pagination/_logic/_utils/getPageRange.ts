// The items the current page holds, from 1: `first`–`last` of `total`; a page of one item has `first === last`.
export type PageRange = {
    first: number;
    last: number;
    total: number;
};

// The range of the page, from 1; the last page holds what is left of the items.
export const getPageRange = (page: number, perPage: number, total: number): PageRange => {
    return { first: (page - 1) * perPage + 1, last: Math.min(page * perPage, total), total };
};
