// A name in camelCase as words, the first one capitalised: «favoriteToggle» is «Favorite toggle».
export const formatTerm = (name: string): string => {
    const words = name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
    return words.charAt(0).toUpperCase() + words.slice(1);
};
