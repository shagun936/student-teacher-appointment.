import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// protect page
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  }
});

const form = document.getElementById("bookingForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const studentName = document.getElementById("studentName").value;
  const teacher = document.getElementById("teacher").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  try {
    await addDoc(collection(db, "appointments"), {
      studentName,
      teacher,
      date,
      time,
      userId: auth.currentUser.uid,
      status: "pending",
      createdAt: new Date()
    });

     msg.innerText = `✅ Appointment booked with ${teacher} on ${date} at ${time}`;

    alert("Appointment booked ✅");
    form.reset();
  } catch (err) {
    alert(err.message);
  }
});
