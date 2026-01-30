// js/teacher.js ✅ FINAL WORKING VERSION

import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  collection,
  query,
  where,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const list = document.getElementById("appointmentsList");
const logoutBtn = document.getElementById("logoutBtn");

/* ---------- LOGOUT ---------- */
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
  });
}

/* ---------- AUTH + LOAD APPOINTMENTS ---------- */
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  list.innerHTML = "";

  const q = query(
    collection(db, "appointments"),
    where("teacher", "in", [
      "Math Teacher",
      "Science Teacher",
      "English Teacher"
    ])
  );

  const snap = await getDocs(q);

  if (snap.empty) {
    list.innerHTML = "<li>No appointments yet</li>";
    return;
  }

  snap.forEach((doc) => {
    const a = doc.data();
    const li = document.createElement("li");
    li.textContent = `${a.studentName} | ${a.teacher} | ${a.date} ${a.time}`;
    list.appendChild(li);
  });
});






