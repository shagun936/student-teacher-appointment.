// js/auth.js

import { auth, db } from "./firebase.js";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* ---------- LOGIN ---------- */

/* ---------- LOGIN ---------- */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);

      const userRef = doc(db, "users", cred.user.uid);
      const snap = await getDoc(userRef);

      // 👇 CHANGE STARTS HERE
      if (!snap.exists()) {
        await setDoc(userRef, {
          email: cred.user.email,
          role: "student"
        });

        // STOP execution here
        window.location.href = "booking.html";
        return;
      }
      // 👆 CHANGE ENDS HERE

      const role = snap.data().role;

      if (role === "teacher") {
        window.location.href = "dashboard.html";
      } else {
        window.location.href = "booking.html";
      }

    } catch (err) {
      alert(err.message);
    }
  });
}




/* ---------- REGISTER ---------- */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, "users", cred.user.uid), {
        email,
        role
      });

      window.location.href = "booking.html";
    } catch (err) {
      alert(err.message);
    }
  });
}

