import { Skeleton } from "@chakra-ui/react";
import type { FC } from "react";
import { usePresenter } from "./_logic/usePresenter";

// Whose history the pane shows, or its skeleton while the users load.
export const HistoryTitle: FC = () => {
    const { loading, text } = usePresenter();

    if (loading) {
        return <Skeleton shape="line" mt="0" aria-hidden="true" />;
    }
    return text;
};
