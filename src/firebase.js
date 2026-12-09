// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNErk9_teVMMBwBG1ylxtHkP1S5EuMOns",
  authDomain: "parcialfinalajpv.firebaseapp.com",
  projectId: "parcialfinalajpv",
  storageBucket: "parcialfinalajpv.firebasestorage.app",
  messagingSenderId: "986125812696",
  appId: "1:986125812696:web:da658ba689f0b7fed8e8ad",
  measurementId: "G-6RW2WT9TH8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)