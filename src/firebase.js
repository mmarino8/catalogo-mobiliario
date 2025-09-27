
// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDRlOenxBmx1XjEAOVateHPIpt5Xf-GERs",
  authDomain: "mueblex-a4518.firebaseapp.com",
  projectId: "mueblex-a4518",
  storageBucket: "mueblex-a4518.firebasestorage.app",
  messagingSenderId: "829753404402",
  appId: "1:829753404402:web:c9391aeda3ac417082d96b"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar Firestore
export const db = getFirestore(app);