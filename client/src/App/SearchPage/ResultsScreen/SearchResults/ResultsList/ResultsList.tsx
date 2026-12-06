import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { RESULTS_GRID_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { CardGrid } from "../_components/CardGrid/CardGrid";
import { CardSkeletons } from "../_components/CardSkeletons/CardSkeletons";
import { PageChangeTransition } from "./PageChangeTransition/PageChangeTransition";
import { ResultsListPagination } from "./ResultsListPagination/ResultsListPagination";
import { ShowCard } from "./ShowCard/ShowCard";
import { usePresenter } from "./_logic/usePresenter";

// Results: one page of show cards in the design of the showCard flag, and the pages below. While the answer of
// another genre or page is late, card skeletons stand in place of the cards.
export const ResultsList: FC = () => {
    const { shows, isLate } = usePresenter();

    return (
        <Box>
            <PageChangeTransition />
            <Box mb="12">
                {isLate ? (
                    <CardSkeletons />
                ) : (
                    <CardGrid id={RESULTS_GRID_ID} as="ul" listStyle="none">
                        {shows.map((show) => (
                            <li key={show.id}>
                                <ShowCard show={show} />
                            </li>
                        ))}
                    </CardGrid>
                )}
            </Box>
            <ResultsListPagination />
        </Box>
    );
};
