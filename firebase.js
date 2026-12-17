// Firebase configuration + Auth + Realtime Database helpers.
// IMPORTANT: Replace every YOUR_* value with your Firebase Web App config.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getDatabase, ref, set, update, onValue, get, push, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";
import { getAuth, signInAnonymously, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBEZAMhmAB-JvtG3JPynW9H_n7tFsumQc8",
  authDomain: "pronunciation-battle.firebaseapp.com",
  databaseURL: "https://pronunciation-battle-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "pronunciation-battle",
  storageBucket: "pronunciation-battle.firebasestorage.app",
  messagingSenderId: "459235468046",
  appId: "1:459235468046:web:c7d1bfa3e477ecf9582d5f"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export const auth = getAuth(app);
export { ref, set, update, onValue, get, push, serverTimestamp, signInAnonymously, signInWithEmailAndPassword, onAuthStateChanged, signOut };

export async function ensureAnonymousAuth() {
  if (auth.currentUser) return auth.currentUser;
  const result = await signInAnonymously(auth);
  return result.user;
}
