import { forgetSearchInStore, getRequest, setValueInStore } from "~/stores/searchStore";

// Empties the field and forgets the search: the request on its way is cancelled, and the results are idle again.
export const clearSearch = (): void => {
    getRequest()?.abort();
    setValueInStore("");
    forgetSearchInStore();
};
