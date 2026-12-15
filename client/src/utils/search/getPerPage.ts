import type { ShowCardDesign } from "~/types/ShowCardDesign";

// The shows a page holds in each design of the cards: a row of three posters, or two rows of two backdrops.
const PER_PAGE = {
    poster: 3,
    backdrop: 4,
} satisfies Record<ShowCardDesign, number>;

// The shows a page holds with the cards of `design`: the size of the page the client asks for, and the number of its
// skeletons.
export const getPerPage = (design: ShowCardDesign): number => {
    return PER_PAGE[design];
};
