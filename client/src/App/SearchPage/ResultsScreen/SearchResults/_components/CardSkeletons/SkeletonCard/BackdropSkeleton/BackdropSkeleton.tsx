import { Box, Skeleton } from "@chakra-ui/react";
import type { FC } from "react";

// The placeholder of a backdrop card while results load: the frame of BackdropCard, veiled as the card, with its
// padding and poster, so it has the card's height and the cards replace it without a jump; lines for the rating, the
// name and the years, and two chips for the genres.
export const BackdropSkeleton: FC = () => {
    return (
        <Box
            aria-hidden="true"
            position="relative"
            isolation="isolate"
            display="flex"
            alignItems="center"
            gap={{ base: "4", md: "6" }}
            py={{ base: "3", md: "4" }}
            pl={{ base: "3", md: "4" }}
            pr={{ base: "12", md: "16" }}
            borderWidth="1px"
            borderColor="border"
            rounded={{ base: "md", md: "lg" }}
            bg="bg.subtle"
            _after={{ content: '""', position: "absolute", inset: "0", zIndex: "-1", bg: "bg.veil" }}
        >
            <Skeleton
                shape="poster"
                w={{ base: "thumb", md: "cardPoster" }}
                flex="none"
                rounded={{ base: "sm", md: "md" }}
            />
            <Box display="grid" justifyItems="start" gap="2" w="full">
                <Skeleton shape="lineShort" mt="0" />
                <Skeleton shape="line" mt="0" w="80%" />
                <Skeleton shape="lineShort" mt="0" />
                <Box display="flex" gap="2" mt={{ base: "1", md: "2" }}>
                    <Skeleton w="16" h="6" rounded="full" />
                    <Skeleton w="16" h="6" rounded="full" />
                </Box>
            </Box>
        </Box>
    );
};
