import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyABnhIRgykt2aJrEIp6JjB_XDeGtXBmqMk",
  authDomain: "foodrush-7f408.firebaseapp.com",
  projectId: "foodrush-7f408",
  storageBucket: "foodrush-7f408.firebasestorage.app",
  messagingSenderId: "190000955024",
  appId: "1:190000955024:web:6f52e8817e45395ad0a215",
  measurementId: "G-NCQ08H7M75"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function saveOrder(orderData) {
  const docRef = await addDoc(collection(db, 'orders'), {
    ...orderData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}
