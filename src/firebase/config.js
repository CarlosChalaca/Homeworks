// Import the functions you need from the SDKs you need
import { getAuth } from 'firebase/auth';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { GoogleAuthProvider } from "firebase/auth";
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
  appId: "1:71427931285:web:bb40e083aa7b1f7dfd6f9c",
  measurementId: "G-VJTCBNZ0T4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase
const auth = getAuth()

export { app, auth }
export const googleProvider = new GoogleAuthProvider();