import { Skeleton } from "@chakra-ui/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// How many events the chosen user has, and since when; its skeleton while the users load.
export const HistoryMeta: FC = () => {
    const { loading, text } = usePresenter();

    if (loading) {
        return <Skeleton shape="lineShort" aria-hidden="true" />;
    }
    return text;
};
