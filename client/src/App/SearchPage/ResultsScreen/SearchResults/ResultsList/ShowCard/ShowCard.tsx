import type { FC } from "react";
import type { ShowCardDesign } from "~/types/ShowCardDesign";
import { BackdropCard } from "./BackdropCard/BackdropCard";
import { PosterCard } from "./PosterCard/PosterCard";
import { usePresenter, type ShowCardProps } from "./_logic/usePresenter";

export type { ShowCardProps } from "./_logic/usePresenter";

const CARDS = {
    poster: PosterCard,
    backdrop: BackdropCard,
} satisfies Record<ShowCardDesign, FC<ShowCardProps>>;

// A show card of the results, in the design of the showCard flag.
export const ShowCard: FC<ShowCardProps> = (props) => {
    const { design } = usePresenter();
    const Card = CARDS[design];

    return <Card {...props} />;
};
