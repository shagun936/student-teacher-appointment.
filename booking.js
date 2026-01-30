// booking.js
import { auth } from "./firebase.js";
import { onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  }
});

document.getElementById("bookingForm").addEventListener("submit", function (e) {
  alert("Submit working"); // 👈 MUST SHOW
  e.preventDefault();
  window.location.href = "confirmation.html";
});


document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  const studentInput = document.querySelector('input[type="text"]');
  const teacherSelect = document.querySelector("select");
  const dateInput = document.querySelector('input[type="date"]');
  const timeInput = document.querySelector('input[type="time"]');

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const studentName = studentInput.value.trim();
    const teacherName = teacherSelect.value;
    const date = dateInput.value;
    const time = timeInput.value;

    // 🔒 Basic validation
    if (!studentName || !teacherName || !date || !time) {
      alert("Please fill all the fields.");
      return;
    }

    // 📦 Save data (simulate backend)
    localStorage.setItem("student", studentName);
    localStorage.setItem("teacher", teacherName);
    localStorage.setItem("date", date);
    localStorage.setItem("time", time);

    // 🚀 Redirect to confirmation page
    window.location.href = "confirmation.html";
  });
});
