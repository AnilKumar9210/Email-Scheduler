// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { useContext } from "react";


const firebaseConfig = {
  apiKey: "AIzaSyCU8-G2jxW16XilYrIhOUCLc37kHXY2nWM",
  authDomain: "email-scheduler-4b926.firebaseapp.com",
  projectId: "email-scheduler-4b926",
  storageBucket: "email-scheduler-4b926.firebasestorage.app",
  messagingSenderId: "561931265198",
  appId: "1:561931265198:web:3b85a241c0ac81985c393f",
  measurementId: "G-C1F0FE7RQH"
};



const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth (app)
export const googleAuthProvider  = new GoogleAuthProvider ()

