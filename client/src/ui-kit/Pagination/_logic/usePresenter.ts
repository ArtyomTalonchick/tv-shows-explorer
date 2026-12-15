import { getPageCount } from "./_utils/getPageCount";
import { getPageRange, type PageRange } from "./_utils/getPageRange";
import { listPages, type PageItem } from "./_utils/listPages";

export type PaginationProps = {
    // The current page, from 1.
    page: number;
    perPage: number;
    // The number of items on all pages.
    total: number;
    onPageChange: (page: number) => void;
    // The line under the buttons: the user names its items, so the words are its own.
    formatRange: (range: PageRange) => string;
};

type UsePresenterResult = {
    pages: PageItem[];
    isFirst: boolean;
    isLast: boolean;
    // The range of the current page, in the words of `formatRange`.
    info: string;
    goTo: (page: number) => void;
    goBack: () => void;
    goNext: () => void;
};

export const usePresenter = ({
    page,
    perPage,
    total,
    onPageChange,
    formatRange,
}: PaginationProps): UsePresenterResult => {
    const pageCount = getPageCount(total, perPage);

    return {
        pages: listPages(pageCount, page),
        isFirst: page === 1,
        isLast: page === pageCount,
        info: formatRange(getPageRange(page, perPage, total)),
        goTo: onPageChange,
        goBack: () => onPageChange(page - 1),
        goNext: () => onPageChange(page + 1),
    };
};
