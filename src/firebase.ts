import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc,
  serverTimestamp,
  orderBy
} from 'firebase/firestore';
import { 
  getStorage, 
  ref, 
  uploadBytes, 
  getDownloadURL 
} from 'firebase/storage';

// Firebase Config derived from firebase-applet-config.json
const firebaseConfig = {
  apiKey: "AIzaSyCzErxCJFzfxuf2uhiuKUL0Ba2Z_P6CmLw",
  authDomain: "studious-matrix-476813-n5.firebaseapp.com",
  projectId: "studious-matrix-476813-n5",
  storageBucket: "studious-matrix-476813-n5.firebasestorage.app",
  messagingSenderId: "634039448143",
  appId: "1:634039448143:web:2ed9f2cf205e271424303a"
};

// Custom firestore database ID from firebase-applet-config.json
const CUSTOM_DB_ID = "ai-studio-giglink-33cc0305-688e-463e-b3d4-74d0e37cbcfc";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Firestore with custom database ID
export const db = getFirestore(app, CUSTOM_DB_ID);

// Initialize Storage
export const storage = getStorage(app);

export { 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc,
  serverTimestamp,
  orderBy,
  ref,
  uploadBytes,
  getDownloadURL
};
