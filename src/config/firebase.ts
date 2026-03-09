import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyBORHgS4B0guM5Qvj1BIH4z8MrG9MCaMkg",
    authDomain: "score-app-4c702.firebaseapp.com",
    projectId: "score-app-4c702",
    storageBucket: "score-app-4c702.firebasestorage.app",
    messagingSenderId: "265586697695",
    appId: "1:265586697695:web:93a42e7edbeaf429a7906a",
    measurementId: "G-CEENZW9V0L"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
