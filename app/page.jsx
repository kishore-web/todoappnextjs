"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  createTodo,
  updateTodo,
  deleteTodo,
  subscribeTodos,
} from "@/lib/todoService";

export default function Home() {
  return (
    <ProtectedRoute>
      <TodoApp />
    </ProtectedRoute>
  );
}

function TodoApp() {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [loading, setLoading] = useState(false);

  // Subscribe to todos
  useEffect(() => {
    if (user) {
      const unsubscribe = subscribeTodos(user.uid, (updatedTodos) => {
        setTodos(updatedTodos);
      });
      return unsubscribe;
    }
  }, [user]);

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    setLoading(true);
    try {
      await createTodo(user.uid, newTodo);
      setNewTodo("");
    } catch (error) {
      alert("Failed to add todo");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (todoId, completed) => {
    try {
      await updateTodo(todoId, { completed: !completed });
    } catch (error) {
      alert("Failed to update todo");
    }
  };

  const handleDelete = async (todoId) => {
    if (!confirm("Are you sure you want to delete this todo?")) return;

    try {
      await deleteTodo(todoId);
    } catch (error) {
      alert("Failed to delete todo");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">My Todos</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.displayName}</span>
            <button
              onClick={logout}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Add Todo Form */}
        <form onSubmit={handleAddTodo} className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a new todo..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors disabled:bg-gray-400"
            >
              {loading ? "Adding..." : "Add"}
            </button>
          </div>
        </form>

        {/* Todo List */}
        <div className="space-y-2">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No todos yet. Add one above!
            </p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="bg-white p-4 rounded-lg shadow flex items-center gap-3"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo.id, todo.completed)}
                  className="w-5 h-5 cursor-pointer"
                />
                <span
                  className={`flex-1 ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.title}
                </span>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Footer with Buy Me a Coffee */}
      <footer className="fixed bottom-4 right-4">
        <a
          href="https://www.buymeacoffee.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-full shadow-lg transition-colors flex items-center gap-2"
        >
          ☕ Buy me a coffee
        </a>
      </footer>
    </div>
  );
}
