// A guest, as the analytics page names one: «Visitor 9f3a», the start of the id their browser keeps.
export const formatGuestName = (id: string): string => `Visitor ${id.slice(0, 4)}`;
