// Where the check of the admin token of the link is: the admin area shows its pages only to a token not refused.
export type AdminStatus = "checking" | "valid" | "denied" | "failed";
