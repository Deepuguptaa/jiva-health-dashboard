import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getDatabase,
} from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAA1DUzUbnhZj5fMHfmox7wVWr3czCupLg",
  authDomain: "jiva-health-dashboard.firebaseapp.com",
  projectId: "jiva-health-dashboard",
  storageBucket: "jiva-health-dashboard.firebasestorage.app",
  messagingSenderId: "467300926326",
  appId: "1:467300926326:web:c4940c0d2365f1174e7057"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); 
export const database =
  getDatabase(app);
export default app;