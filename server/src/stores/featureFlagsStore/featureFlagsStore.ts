import { featureFlagsSchema } from "@tv-shows-explorer/shared";
import type { FeatureFlagName, FeatureFlags } from "@tv-shows-explorer/shared";
import { FieldValue } from "firebase-admin/firestore";
import { featureFlagsDocument } from "./featureFlagsDocument";

// The feature flags, in one Firestore document, read on every call: the site has a user or two, so a read per poll
// stays far inside the free tier, and every instance answers the latest values with no memory to keep in step. The
// values are parsed by the registry of the shared package. The tests mock Firestore.
export const featureFlagsStore = {
    // The values of every flag. A flag missing from the document gets its default, an unknown one is dropped. A
    // document that fails the schema was edited by hand, since `set` writes only checked values: the read fails
    // rather than answer the defaults, which would open the sign-up on a typo.
    read: async (): Promise<FeatureFlags> => {
        const snapshot = await featureFlagsDocument().get();
        return featureFlagsSchema.parse(snapshot.data() ?? {});
    },
    // Writes the value of one flag. It does not check the value: the caller does, by the schema of the flag.
    set: async <N extends FeatureFlagName>(name: N, value: FeatureFlags[N]): Promise<void> => {
        await featureFlagsDocument().set({ [name]: value }, { merge: true });
    },
    // Removes the value of one flag, so it reads as its default again.
    reset: async (name: FeatureFlagName): Promise<void> => {
        await featureFlagsDocument().set({ [name]: FieldValue.delete() }, { merge: true });
    },
};
