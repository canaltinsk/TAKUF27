import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDRVz-BFyplBKuzWFZfyiwn0WTZ9kMf09o",
  authDomain: "takuf-27.firebaseapp.com",
  projectId: "takuf-27",
  storageBucket: "takuf-27.firebasestorage.app",
  messagingSenderId: "184598260096",
  appId: "1:184598260096:web:b047268195534802217965",
  measurementId: "G-DR1YX5CZTP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);
