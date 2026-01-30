// Firebase CDN imports (VERY IMPORTANT)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your Firebase config (this part IS correct 👍)
const firebaseConfig = {
  apiKey: "AIzaSyCeZtYku-zishX22m9zTyrPVnXnnv6lkd8",
  authDomain: "student-teacher-appointm-67eb7.firebaseapp.com",
  projectId: "student-teacher-appointm-67eb7",
  storageBucket: "student-teacher-appointm-67eb7.appspot.com",
  messagingSenderId: "569782963672",
  appId: "1:569782963672:web:c3510b8931983392feb6ad"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
