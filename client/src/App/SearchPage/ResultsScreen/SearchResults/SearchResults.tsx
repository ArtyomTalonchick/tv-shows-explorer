import { Box, Container } from "@chakra-ui/react";
import type { FC } from "react";
import { RESULTS_STATE_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { GenreFilter } from "./GenreFilter/GenreFilter";
import { ResultsEmpty } from "./ResultsEmpty/ResultsEmpty";
import { ResultsError } from "./ResultsError/ResultsError";
import { ResultsChangeTransition } from "./ResultsChangeTransition/ResultsChangeTransition";
import { ResultsHead } from "./ResultsHead/ResultsHead";
import { ResultsIdle } from "./ResultsIdle/ResultsIdle";
import { ResultsList } from "./ResultsList/ResultsList";
import { ResultsLoading } from "./ResultsLoading/ResultsLoading";
import { usePresenter } from "./_logic/usePresenter";

// The results area: the heading and the genre chips, then the component of the current state. An empty field
// shows only the idle message. While the shown results wait for the next answer they cannot be pressed; they are not
// dimmed, as the answer comes in a view transition, whose pictures of the cards are taken without a dim around them.
export const SearchResults: FC = () => {
    const { hasHead, hasGenres, hasList, isBusy, isIdle, isLoading, isEmpty, isError } = usePresenter();

    return (
        <Container
            as="section"
            aria-label="Search results"
            maxW="content"
            px={{ base: "4", md: "12" }}
            pt={{ base: "8", md: "12" }}
            pb={{ base: "10", md: "16" }}
            flex="1"
            display="flex"
            flexDirection="column"
        >
            <ResultsChangeTransition />
            <Box aria-busy={isBusy} inert={isBusy}>
                {hasHead && <ResultsHead />}
                {hasGenres && <GenreFilter />}
                {hasList && <ResultsList />}
            </Box>
            {/* No box of its own: each state lays itself out in the area. */}
            <Box id={RESULTS_STATE_ID} display="contents">
                {isIdle && <ResultsIdle />}
                {isLoading && <ResultsLoading />}
                {isEmpty && <ResultsEmpty />}
                {isError && <ResultsError />}
            </Box>
        </Container>
    );
};
