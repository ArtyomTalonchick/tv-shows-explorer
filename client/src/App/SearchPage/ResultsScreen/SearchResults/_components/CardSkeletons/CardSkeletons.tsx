import { Box } from "@chakra-ui/react";
import type { FC } from "react";
import { CARD_SKELETONS_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { SkeletonCard } from "./SkeletonCard/SkeletonCard";

// One placeholder per card of a page.
const CARD_SKELETONS = [1, 2, 3];

// The card skeletons of a page while its answer loads, in the grid of the cards.
export const CardSkeletons: FC = () => {
    return (
        <Box
            id={CARD_SKELETONS_ID}
            aria-busy="true"
            display="grid"
            gridTemplateColumns={{ base: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" }}
            gap="8"
        >
            {CARD_SKELETONS.map((n) => (
                <SkeletonCard key={n} />
            ))}
        </Box>
    );
};
