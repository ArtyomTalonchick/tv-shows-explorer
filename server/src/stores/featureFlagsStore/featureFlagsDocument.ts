import { getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import type { DocumentReference } from "firebase-admin/firestore";

// The document of the feature flags, `settings/featureFlags`: a field per flag that was set. Firebase starts on the
// first call, not on import.
export const featureFlagsDocument = (): DocumentReference => {
    if (getApps().length === 0) {
        initializeApp();
    }
    return getFirestore().collection("settings").doc("featureFlags");
};
