// Import the core functions we need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// --- This is YOUR Firebase project configuration ---
// This is now the *only* place this code exists.
const firebaseConfig = {
  apiKey: "AIzaSyBXtqDBTEAv8mLCApRMMO95exmfuOKWxrg",
  authDomain: "the-skill-link.firebaseapp.com",
  projectId: "the-skill-link",
  storageBucket: "the-skill-link.firebasestorage.app",
  messagingSenderId: "313346180197",
  appId: "1:313346180197:web:943163a0fc03322605728c",
  measurementId: "G-JC4F1LQF6V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export the services
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };