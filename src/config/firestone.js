import { initializeApp, cert} from "firebase-admin/app";
import { getFirestore } from 'firebase-admin/firestore';
import 'dotenv/config';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
};

let db;

function initFirestore() {
  if (db) return db;

  // Opción A: usando variables de entorno
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey
    })
  });

  db = getFirestore();
  console.log('✅ Firestore inicializado');
  return db;

  // Opción B (alternativa): cargar el JSON directamente
  // const serviceAccount = require('../../serviceAccountKey.json');
  // initializeApp({ credential: cert(serviceAccount) });
  // db = getFirestore();
}



// const app = initializeApp(firebaseConfig);
db = initFirestore();

export { db};