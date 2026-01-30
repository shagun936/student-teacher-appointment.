import { db } from "./firebase.js";
import { collection, addDoc, Timestamp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

export async function logAction(userId, action) {
  console.log(action);
  await addDoc(collection(db, "logs"), {
    userId,
    action,
    time: Timestamp.now()
  });
}
