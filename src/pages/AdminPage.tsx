// src/pages/AdminPage.tsx
import { useState } from "react";

interface User {
  id: number;
  name: string;
  role: "user" | "admin";
}

const mockUsers: User[] = [
  { id: 1, name: "Alice", role: "user" },
  { id: 2, name: "Bob", role: "admin" },
];

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);

  const toggleRole = (id: number) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, role: u.role === "user" ? "admin" : "user" } : u
      )
    );
  };

  return (
    <div>
      <h1 className="text-xl font-bold">User Management</h1>
      <ul>
        {users.map((u) => (
          <li key={u.id} className="flex justify-between border p-2 my-1">
            {u.name} - {u.role}
            <button
              onClick={() => toggleRole(u.id)}
              className="px-2 py-1 bg-yellow-400"
            >
              Toggle Role
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
