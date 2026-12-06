import { Box, type HTMLChakraProps } from "@chakra-ui/react";
import type { FC } from "react";
import { RESULTS_GRID_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import type { ShowCardDesign } from "~/types/ShowCardDesign";
import { CardSkeletons } from "../_components/CardSkeletons/CardSkeletons";
import { PageChangeTransition } from "./PageChangeTransition/PageChangeTransition";
import { ResultsListPagination } from "./ResultsListPagination/ResultsListPagination";
import { ShowCard } from "./ShowCard/ShowCard";
import { usePresenter } from "./_logic/usePresenter";

// One column on mobile; from md, three posters or two backdrops in a row.
const GRID_STYLES = {
    poster: { gridTemplateColumns: { base: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" }, gap: "8" },
    backdrop: {
        gridTemplateColumns: { base: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
        gap: { base: "4", md: "6" },
    },
} satisfies Record<ShowCardDesign, HTMLChakraProps<"ul">>;

// Results: one page of show cards in the design of the showCard flag, and the pages below. While the answer of
// another genre or page is late, card skeletons stand in place of the cards.
export const ResultsList: FC = () => {
    const { shows, isLate, design } = usePresenter();

    return (
        <Box>
            <PageChangeTransition />
            <Box mb="12">
                {isLate ? (
                    <CardSkeletons />
                ) : (
                    <Box id={RESULTS_GRID_ID} as="ul" listStyle="none" display="grid" {...GRID_STYLES[design]}>
                        {shows.map((show) => (
                            <li key={show.id}>
                                <ShowCard show={show} />
                            </li>
                        ))}
                    </Box>
                )}
            </Box>
            <ResultsListPagination />
        </Box>
    );
};
