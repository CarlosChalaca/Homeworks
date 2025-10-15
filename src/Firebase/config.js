// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyATOGU_ArabRx8qwQssO1j3-SqW5CzWvWE",
  authDomain: "carloschalaca-9b3a6.firebaseapp.com",
  projectId: "carloschalaca-9b3a6",
  storageBucket: "carloschalaca-9b3a6.firebasestorage.app",
  messagingSenderId: "71427931285",
  appId: "1:71427931285:web:35e8f7d494016423fd6f9c",
  measurementId: "G-DN7BFTJJYF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);