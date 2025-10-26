import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const TODOS_COLLECTION = "todos";

// Create a new todo
export const createTodo = async (userId, title, description = "") => {
  try {
    const todoRef = await addDoc(collection(db, TODOS_COLLECTION), {
      userId,
      title,
      description,
      completed: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return todoRef.id;
  } catch (error) {
    console.error("Error creating todo:", error);
    throw error;
  }
};

// Update a todo
export const updateTodo = async (todoId, updates) => {
  try {
    const todoRef = doc(db, TODOS_COLLECTION, todoId);
    await updateDoc(todoRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error updating todo:", error);
    throw error;
  }
};

// Delete a todo
export const deleteTodo = async (todoId) => {
  try {
    await deleteDoc(doc(db, TODOS_COLLECTION, todoId));
  } catch (error) {
    console.error("Error deleting todo:", error);
    throw error;
  }
};

// Subscribe to user's todos (real-time updates)
export const subscribeTodos = (userId, callback) => {
  const q = query(
    collection(db, TODOS_COLLECTION),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const todos = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(todos);
  });
};
