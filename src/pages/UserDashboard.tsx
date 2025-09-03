// src/pages/UserDashboard.tsx
import { useEffect, useState } from "react";
// ✅ 1. Import from your new config file
import axios from "../api/axiosConfig";

// Define a type for your inventory data for better type safety
interface Inventory {
  id: string;
  title: string;
}

const UserDashboard = () => {
  const [owned, setOwned] = useState<Inventory[]>([]);
  const [accessible, setAccessible] = useState<Inventory[]>([]);

  // ✅ 2. Add loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Use Promise.all to fetch both sets of data concurrently
        const [ownedRes, accessibleRes] = await Promise.all([
          axios.get<Inventory[]>("/api/user/owned"),
          axios.get<Inventory[]>("/api/user/accessible")
        ]);

        setOwned(ownedRes.data);
        setAccessible(accessibleRes.data);
      } catch (err: any) {
        // If an error occurs (like 401 Unauthorized), set an error message
        setError("Failed to load dashboard. Please make sure you are logged in.");
        console.error(err);
      } finally {
        // Stop loading whether it succeeded or failed
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ✅ 3. Render UI based on the state
  if (loading) {
    return <div className="text-white text-center p-6">Loading your dashboard...</div>;
  }

  if (error) {
    return <div className="text-red-500 bg-red-100 p-4 rounded text-center">{error}</div>;
  }

  return (
    <div className="container mx-auto p-6 text-white">
      <h1 className="text-2xl font-bold">My Dashboard</h1>

      <h2 className="mt-4 text-lg font-semibold">My Inventories</h2>
      <ul>
        {owned.length > 0 ? (
          owned.map((inv) => <li key={inv.id}>{inv.title}</li>)
        ) : (
          <li className="text-gray-400">You haven't created any inventories yet.</li>
        )}
      </ul>

      <h2 className="mt-4 text-lg font-semibold">Inventories I Can Edit</h2>
      <ul>
        {accessible.length > 0 ? (
          accessible.map((inv) => <li key={inv.id}>{inv.title}</li>)
        ) : (
          <li className="text-gray-400">No inventories have been shared with you.</li>
        )}
      </ul>
    </div>
  );
};

export default UserDashboard;