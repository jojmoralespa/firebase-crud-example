const { db} = require('../config/firestone');
const {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
} = require("firebase-admin/firestore");

const COLLECTION = 'task';

const taskRef = db.collection(COLLECTION);

async function createTask(payload) {
    const ref =  await  taskRef.doc().set(payload);
    // const ref = await addDoc(collection(db, COLLECTION), payload);

  return ref;
}

async function getAllTasks() {
    const ref = await taskRef.get();
    return ref.docs.map(doc => ({ id: doc.id, ...doc.data() }));
//   const snap = await db.collection(COLLECTION).orderBy('createdAt', 'desc').get();
//   return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

async function getTaskById(id) {
//   const doc = await db.collection(COLLECTION).doc(id).get();
//   if (!doc.exists) return null;
//   return { id: doc.id, ...doc.data() };
}

async function updateTask(id, changes) {
//   const now = admin.firestore.FieldValue.serverTimestamp();
//   await db.collection(COLLECTION).doc(id).set(Object.assign({}, changes, { updatedAt: now }), { merge: true });
//   const doc = await db.collection(COLLECTION).doc(id).get();
//   if (!doc.exists) return null;
//   return { id: doc.id, ...doc.data() };
}

async function deleteTask(id) {
//   await db.collection(COLLECTION).doc(id).delete();
//   return true;
}

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask };
