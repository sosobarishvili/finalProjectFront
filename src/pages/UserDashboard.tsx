import { useEffect, useState } from "react";
import axios from "axios";

const UserDashboard = () => {
  const [owned, setOwned] = useState([]);
  const [accessible, setAccessible] = useState([]);

  useEffect(() => {
    axios.get("/api/user/owned").then(res => setOwned(res.data));
    axios.get("/api/user/accessible").then(res => setAccessible(res.data));
  }, []);

  return (
    <div className="container mx-auto p-6 text-white">
      <h1 className="text-2xl font-bold">My Dashboard</h1>

      <h2 className="mt-4 text-lg font-semibold">Owned Inventories</h2>
      <ul>
        {owned.map((inv: any) => (
          <li key={inv.id}>{inv.title}</li>
        ))}
      </ul>

      <h2 className="mt-4 text-lg font-semibold">Accessible Inventories</h2>
      <ul>
        {accessible.map((inv: any) => (
          <li key={inv.id}>{inv.title}</li>
        ))}
      </ul>
    </div>
  );
};
export default UserDashboard;
