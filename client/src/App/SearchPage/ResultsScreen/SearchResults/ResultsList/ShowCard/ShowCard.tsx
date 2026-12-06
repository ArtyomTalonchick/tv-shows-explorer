import type { FC } from "react";
import { PosterCard, type PosterCardProps } from "./PosterCard/PosterCard";

export type ShowCardProps = PosterCardProps;

// A show card of the results.
export const ShowCard: FC<ShowCardProps> = (props) => {
    return <PosterCard {...props} />;
};
