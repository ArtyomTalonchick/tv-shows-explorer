import type { SearchAnswer } from "~/types/SearchAnswer";
import { searchStore } from "../searchStore";
import { getIsAnswerCurrent } from "../reads";

const answerTo = (query: string): SearchAnswer => ({ query, data: null, failed: true });

describe("searchStore reads", () => {
    it.each([
        ["the answer to the current query", "dark", answerTo("dark"), true],
        ["an older answer kept while a new query loads", "dark s", answerTo("dark"), false],
        ["no answer", "dark", null, false],
    ])("tells %s", (_, query, answer, expected) => {
        searchStore.setState({ query, answer });

        expect(getIsAnswerCurrent()).toBe(expected);
    });
});
