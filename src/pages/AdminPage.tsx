import { useState, useEffect } from "react";
import { adminApi } from "../api"; // Import your adminApi
import type { User } from "../types"; // Import your User type
import { useAuth } from "../context/AuthContext";

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const { user: currentUser } = useAuth(); // Get the currently logged-in admin

  const fetchUsers = async () => {
    try {
      const fetchedUsers = await adminApi.getUsers();
      setUsers(fetchedUsers);
    } catch (error) {
      console.error("Failed to fetch users", error);
      alert("You do not have access to this page.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSelectUser = (id: string) => {
    setSelectedUsers(prev =>
      prev.includes(id) ? prev.filter(userId => userId !== id) : [...prev, id]
    );
  };

  const handleAction = async (action: 'block' | 'unblock' | 'delete' | 'toggleAdmin') => {
    if (selectedUsers.length === 0) {
      alert("Please select at least one user.");
      return;
    }

    // Safety check: prevent admin from blocking/deleting themselves
    if (action === 'block' || action === 'delete' || action === 'toggleAdmin') {
      if (selectedUsers.includes(currentUser!.id)) {
        alert(`You cannot ${action} your own account.`);
        return;
      }
    }

    try {
      await adminApi.updateUsers(action, selectedUsers);
      await fetchUsers(); // Refresh user list
      setSelectedUsers([]); // Clear selection
    } catch (error) {
      alert(`Failed to perform action: ${action}`);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">User Management</h1>
      <div className="mb-4 flex gap-2">
        <button onClick={() => handleAction('block')} className="bg-yellow-500 text-white px-3 py-1 rounded">Block</button>
        <button onClick={() => handleAction('unblock')} className="bg-green-500 text-white px-3 py-1 rounded">Unblock</button>
        <button onClick={() => handleAction('toggleAdmin')} className="bg-blue-500 text-white px-3 py-1 rounded">Toggle Admin</button>
        <button onClick={() => handleAction('delete')} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
      </div>
      <table className="w-full text-left">
        <thead>
          <tr><th>Select</th><th>Name</th><th>Email</th><th>Admin</th><th>Blocked</th></tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b">
              <td><input type="checkbox" checked={selectedUsers.includes(u.id)} onChange={() => handleSelectUser(u.id)} /></td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.isAdmin ? 'Yes' : 'No'}</td>
              <td>{u.isBlocked ? 'Yes' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}