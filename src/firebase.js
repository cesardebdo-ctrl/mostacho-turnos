import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAr6vfSU2DdzKJXW6L4us1gg234q021r2Y",
  authDomain: "mostacho-turnos-81348.firebaseapp.com",
  projectId: "mostacho-turnos-81348",
  storageBucket: "mostacho-turnos-81348.firebasestorage.app",
  messagingSenderId: "79780348201",
  appId: "1:79780348201:web:76fdb21b4b0b0ec42bb738"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
