import { firebaseConfig } from "../config/firebase.js";

export const INTERNSHIP_COLLECTION = "internshipApplications";

// Stores one validated application in Firestore. Rejects if it was not saved.
export async function saveInternshipApplication(values) {
  // Loaded on demand so visitors who never apply don't download Firebase. The
  // "lite" build fails fast when offline instead of queueing the write.
  const [
    { initializeApp, getApps, getApp },
    { getFirestore, collection, addDoc, serverTimestamp },
  ] = await Promise.all([
    import("firebase/app"),
    import("firebase/firestore/lite"),
  ]);

  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

  // The fields here must match isValidInternship() in firestore.rules
  await addDoc(collection(getFirestore(app), INTERNSHIP_COLLECTION), {
    ...values,
    status: "new",
    createdAt: serverTimestamp(),
  });
}
