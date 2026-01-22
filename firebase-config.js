// Import fungsi-fungsi dari SDK Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBVfj5GX7hnAhumn7SpmL8a9m_mc1y5_Yo",
  authDomain: "smarlok.firebaseapp.com",
  projectId: "smarlok",
  storageBucket: "smarlok.firebasestorage.app",
  messagingSenderId: "939693884958",
  appId: "1:939693884958:web:1ceb3634a30b32f6e7d00f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);