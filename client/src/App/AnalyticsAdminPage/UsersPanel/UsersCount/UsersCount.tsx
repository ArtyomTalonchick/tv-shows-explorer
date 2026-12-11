import { Skeleton } from "@chakra-ui/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// How many users the panel lists, or its skeleton while they load.
export const UsersCount: FC = () => {
    const text = usePresenter();

    if (text === null) {
        return <Skeleton shape="lineShort" aria-hidden="true" />;
    }
    return text;
};
