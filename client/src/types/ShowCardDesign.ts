import type { FeatureFlags } from "@tv-shows-explorer/shared";

// The design of the show cards of the results, chosen by the showCard flag: the tall poster card or the wide backdrop
// card.
export type ShowCardDesign = FeatureFlags["showCard"];
