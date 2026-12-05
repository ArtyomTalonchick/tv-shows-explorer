import { useState } from "react";

export type UseLoadingResult<A extends unknown[], T> = {
    // On while a call of `run` is waited for.
    isLoading: boolean;
    // Calls the action with its arguments and answers as it does.
    run: (...args: A) => Promise<T>;
};

// The loading state of an async action: a control spins while its own action runs. It goes off when the action
// answers or rejects.
export const useLoading = <A extends unknown[], T>(action: (...args: A) => Promise<T>): UseLoadingResult<A, T> => {
    const [isLoading, setIsLoading] = useState(false);

    const run = async (...args: A): Promise<T> => {
        setIsLoading(true);
        try {
            return await action(...args);
        } finally {
            setIsLoading(false);
        }
    };

    return { isLoading, run };
};
