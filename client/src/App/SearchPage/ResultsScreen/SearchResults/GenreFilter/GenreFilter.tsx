import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { GENRE_FILTER_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { GenreFilterChip } from "./GenreFilterChip/GenreFilterChip";
import { usePresenter } from "./_logic/usePresenter";

// The genre chips above the list: «All», then the genres of the results. They wrap on wide screens and scroll
// in one row, edge to edge, on mobile.
export const GenreFilter: FC = () => {
    const { chips } = usePresenter();

    return (
        <Box
            id={GENRE_FILTER_ID}
            role="group"
            aria-label="Genre"
            display="flex"
            flexWrap={{ base: "nowrap", md: "wrap" }}
            gap="2"
            overflowX={{ base: "auto", md: "visible" }}
            scrollbar="hidden"
            mx={{ base: "-4", md: "0" }}
            px={{ base: "4", md: "0" }}
            mb={{ base: "8", md: "10" }}
        >
            {chips.map((chip) => (
                <GenreFilterChip key={chip.key} {...chip.props} />
            ))}
        </Box>
    );
};
