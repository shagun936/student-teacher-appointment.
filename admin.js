import { db } from "./firebase.js";
import { collection, addDoc, deleteDoc, doc } 
from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { logAction } from "./logger.js";

export async function addTeacher(name, dept, subject, adminId) {
  await addDoc(collection(db, "teachers"), { name, dept, subject });
  logAction(adminId, "Teacher Added");
}

export async function deleteTeacher(id, adminId) {
  await deleteDoc(doc(db, "teachers", id));
  logAction(adminId, "Teacher Deleted");
}
