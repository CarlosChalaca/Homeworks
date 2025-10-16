// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDVaCGGyAzOnBZS8nr4LmfIzYNVzGCiCyo",
  authDomain: "challenge12-d2873.firebaseapp.com",
  projectId: "challenge12-d2873",
  storageBucket: "challenge12-d2873.firebasestorage.app",
  messagingSenderId: "795990733179",
  appId: "1:795990733179:web:b3818d8a84a567c13b4dde",
  measurementId: "G-SXM8L74W9Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);