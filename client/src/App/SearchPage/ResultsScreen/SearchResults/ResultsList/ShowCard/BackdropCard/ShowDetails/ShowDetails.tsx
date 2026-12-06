import { Box, chakra, Heading } from "@chakra-ui/react";
import type { FC } from "react";
import { usePresenter, type ShowDetailsProps } from "./_logic/usePresenter";

export type { ShowDetailsProps } from "./_logic/usePresenter";

// The details of a backdrop card beside its poster: the rating, the name (up to two lines), the years and the genres
// as chips that only show, they do not filter.
export const ShowDetails: FC<ShowDetailsProps> = (props) => {
    const { name, ratingLabel, years, genres } = usePresenter(props);

    return (
        <Box display="grid" justifyItems="start" gap="2" minW="0">
            {ratingLabel && (
                <chakra.span color="accent.fg" fontSize="sm" fontWeight="extrabold">
                    {ratingLabel}
                </chakra.span>
            )}
            <Heading
                as="h3"
                lineClamp="2"
                fontSize={{ base: "lg", md: "xl" }}
                fontWeight="extrabold"
                letterSpacing="tight"
                lineHeight="tight"
                transition="color {durations.fast} {easings.standard}"
                _groupHover={{ color: "accent.fg" }}
            >
                {name}
            </Heading>
            {years && (
                <chakra.span color="fg.muted" fontSize="sm">
                    {years}
                </chakra.span>
            )}
            <chakra.ul display="flex" flexWrap="wrap" gap="2" mt={{ base: "1", md: "2" }} listStyle="none">
                {genres.map((genre) => (
                    <chakra.li
                        key={genre}
                        px="3"
                        py="1"
                        borderWidth="1px"
                        borderColor="border"
                        rounded="full"
                        bg="bg.glass"
                        color="fg.muted"
                        fontSize="xs"
                        fontWeight="semibold"
                        whiteSpace="nowrap"
                    >
                        {genre}
                    </chakra.li>
                ))}
            </chakra.ul>
        </Box>
    );
};
