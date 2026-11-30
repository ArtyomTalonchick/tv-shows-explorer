import { Box, Skeleton } from "@chakra-ui/react";
import type { FC } from "react";
import { CardSkeletons } from "../_components/CardSkeletons/CardSkeletons";

// Placeholders for a row of genre chips.
const CHIP_SKELETONS = [1, 2, 3, 4, 5];

// Loading: chip and card skeletons while the request runs.
export const ResultsLoading: FC = () => {
    return (
        <Box>
            <Box
                aria-hidden="true"
                display="flex"
                gap="2"
                overflowX="hidden"
                mx={{ base: "-4", md: "0" }}
                px={{ base: "4", md: "0" }}
                mb={{ base: "8", md: "10" }}
            >
                {CHIP_SKELETONS.map((n) => (
                    <Skeleton key={n} shape="chip" />
                ))}
            </Box>
            <CardSkeletons />
        </Box>
    );
};
