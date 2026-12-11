import { Skeleton } from "@chakra-ui/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// How many users the panel lists, its skeleton while they load, or nothing when they could not be read.
export const UsersCount: FC = () => {
    const { loading, text } = usePresenter();

    if (loading) {
        return <Skeleton shape="lineShort" aria-hidden="true" />;
    }
    return text;
};
