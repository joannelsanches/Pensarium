import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";





const firebaseConfig = {
  apiKey: "AIzaSyBaax2w_ZymWEs90TM9QzFJ932jXBcupMc",
  authDomain: "aulafirebase1-6fdc4.firebaseapp.com",
  projectId: "aulafirebase1-6fdc4",
  storageBucket: "aulafirebase1-6fdc4.firebasestorage.app",
  messagingSenderId: "213725222510",
  appId: "1:213725222510:web:6282ae6af2dd8ba73b787f"
};



const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);
export { auth, db };
