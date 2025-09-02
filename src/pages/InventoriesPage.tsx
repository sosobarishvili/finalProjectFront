import React, { useState } from "react";
import { api } from "../api";
import InventoryForm from "../components/InvetoryForm";
import type { Inventory } from "@/types";

const InventoriesPage: React.FC = () => {
  const [inventories, setInventories] = useState<Inventory[]>(api.getInventories());
  const [editing, setEditing] = useState<Inventory | null>(null);

  const handleCreate = (data: Omit<Inventory, "id">) => {
    api.createInventory(data);
    setInventories(api.getInventories());
  };

  const handleUpdate = (id: number, data: Omit<Inventory, "id">) => {
    api.updateInventory(id, data);
    setInventories(api.getInventories());
    setEditing(null);
  };

  const handleDelete = (id: number) => {
    api.deleteInventory(id);
    setInventories(api.getInventories());
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Inventories</h2>
      <InventoryForm
        initialData={editing || undefined}
        onSubmit={(data) =>
          editing ? handleUpdate(editing.id, data) : handleCreate(data)
        }
      />

      <ul>
        {inventories.map((inv) => (
          <li key={inv.id} className="border p-2 m-1 flex justify-between">
            <span>{inv.name} - {inv.location}</span>
            <div>
              <button onClick={() => setEditing(inv)} className="px-2 bg-yellow-400">Edit</button>
              <button onClick={() => handleDelete(inv.id)} className="px-2 bg-red-500 ml-2 text-white">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InventoriesPage;
