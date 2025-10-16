// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCoRdPwI11fimRv6XmmfhTiEOmkB1aGFes",
  authDomain: "challenge13-919d8.firebaseapp.com",
  projectId: "challenge13-919d8",
  storageBucket: "challenge13-919d8.firebasestorage.app",
  messagingSenderId: "660573597625",
  appId: "1:660573597625:web:ced446e2f62d2d79211068",
  measurementId: "G-X5DZQZEMQV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getDatabase(app);