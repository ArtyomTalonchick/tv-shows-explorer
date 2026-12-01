import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { RESULTS_GRID_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { CardSkeletons } from "../_components/CardSkeletons/CardSkeletons";
import { PageChangeTransition } from "./PageChangeTransition/PageChangeTransition";
import { ResultsListPagination } from "./ResultsListPagination/ResultsListPagination";
import { ShowCard } from "./ShowCard/ShowCard";
import { GenreChangeTransition } from "./GenreChangeTransition/GenreChangeTransition";
import { usePresenter } from "./_logic/usePresenter";

// Results: one page of show cards, three in a row (one column of rows on mobile), and the pages below. While the
// answer of another genre or page is late, card skeletons stand in place of the cards.
export const ResultsList: FC = () => {
    const { shows, isLate } = usePresenter();

    return (
        <Box>
            <GenreChangeTransition />
            <PageChangeTransition />
            <Box mb="12">
                {isLate ? (
                    <CardSkeletons />
                ) : (
                    <Box
                        id={RESULTS_GRID_ID}
                        as="ul"
                        listStyle="none"
                        display="grid"
                        gridTemplateColumns={{ base: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" }}
                        gap="8"
                    >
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
