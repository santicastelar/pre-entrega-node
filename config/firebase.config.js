import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAsGF7BqhoYPhfDCg3uz7WxxJI2_D2AbiI",
  authDomain: "proyecto-final-node-3758b.firebaseapp.com",
  projectId: "proyecto-final-node-3758b",
  storageBucket: "proyecto-final-node-3758b.firebasestorage.app",
  messagingSenderId: "182400749883",
  appId: "1:182400749883:web:b19deda0f9c801543e271e"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);