import { getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import type { CollectionReference, Firestore } from "firebase-admin/firestore";

// The database, for a write of several documents at once, and the two collections of the activity.
type ActivityCollections = {
    firestore: Firestore;
    events: CollectionReference;
    users: CollectionReference;
};

// Where the activity lies in Firestore: `activityEvents`, a document per event, and `activityUsers`, a summary per
// user. Firebase starts on the first call, not on import.
export const activityCollections = (): ActivityCollections => {
    if (getApps().length === 0) {
        initializeApp();
    }
    const firestore = getFirestore();
    return {
        firestore,
        events: firestore.collection("activityEvents"),
        users: firestore.collection("activityUsers"),
    };
};
