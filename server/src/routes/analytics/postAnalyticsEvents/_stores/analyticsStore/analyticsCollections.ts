import { getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import type { CollectionReference, Firestore } from "firebase-admin/firestore";

// The database, for a write of several documents at once, and the two collections of the analytics.
type AnalyticsCollections = {
    firestore: Firestore;
    events: CollectionReference;
    users: CollectionReference;
};

// Where the analytics lies in Firestore: `analyticsEvents`, a document per event, and `analyticsUsers`, a summary per
// user. Firebase starts on the first call, not on import.
export const analyticsCollections = (): AnalyticsCollections => {
    if (getApps().length === 0) {
        initializeApp();
    }
    const firestore = getFirestore();
    return {
        firestore,
        events: firestore.collection("analyticsEvents"),
        users: firestore.collection("analyticsUsers"),
    };
};
