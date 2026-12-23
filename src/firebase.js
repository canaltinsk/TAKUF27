import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDRVz-BFyplBKuzWFZfyiwn0WTZ9kMf09o',
  authDomain: 'takuf-27.firebaseapp.com',
  projectId: 'takuf-27',
  storageBucket: 'takuf-27.firebasestorage.app',
  messagingSenderId: '184598260096',
  appId: '1:184598260096:web:b047268195534802217965',
  measurementId: 'G-DR1YX5CZTP',
};

// Initialize Firebase App
export const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore
export const db = getFirestore(app);
