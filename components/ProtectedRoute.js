"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return children;
}

// ---

// ## 4. Task Management (CRUD Operations)

// ### 4.1 Firestore Data Structure
// ```
// todos (collection)
//   └── {todoId} (document)
//       ├── userId: string
//       ├── title: string
//       ├── description: string (optional)
//       ├── completed: boolean
//       ├── createdAt: timestamp
//       └── updatedAt: timestamp
