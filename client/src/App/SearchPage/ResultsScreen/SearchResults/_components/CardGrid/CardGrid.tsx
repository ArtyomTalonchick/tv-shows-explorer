import { Box, type HTMLChakraProps } from "@chakra-ui/react";
import type { FC } from "react";
import type { ShowCardDesign } from "~/types/ShowCardDesign";
import { usePresenter, type CardGridProps } from "./_logic/usePresenter";

export type { CardGridProps } from "./_logic/usePresenter";

// One column on mobile; from md, three posters or two backdrops in a row.
const GRID_STYLES = {
    poster: { gridTemplateColumns: { base: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" }, gap: "8" },
    backdrop: {
        gridTemplateColumns: { base: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
        gap: { base: "4", md: "6" },
    },
} satisfies Record<ShowCardDesign, HTMLChakraProps<"div">>;

// The grid of the show cards, and of their skeletons, in the columns of the showCard flag's design.
export const CardGrid: FC<CardGridProps> = (props) => {
    const { design, gridProps } = usePresenter(props);

    return <Box display="grid" {...GRID_STYLES[design]} {...gridProps} />;
};
