import { useEffect, useState } from "react";
import InventoryForm from "../components/InvetoryForm";
import type { Inventory, Category } from "@/types"; // Import Category type
import { inventoryApi, categoryApi } from "../api"; // Import categoryApi

const InventoriesPage: React.FC = () => {
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [editing, setEditing] = useState<Inventory | null>(null);
  const [categories, setCategories] = useState<Category[]>([]); // State for categories

  const fetchInventories = async () => {
    const data = await inventoryApi.getInventories();
    setInventories(data);
  };

  useEffect(() => {
    fetchInventories();
    // Fetch categories when the component mounts
    categoryApi.getCategories().then(setCategories);
  }, []);

  const handleCreate = async (data: Pick<Inventory, "title" | "description" | "categoryId">) => {
    await inventoryApi.createInventory(data);
    await fetchInventories();
  };

  const handleUpdate = async (id: string | number, data: Pick<Inventory, "title" | "description" | "categoryId">) => {
    await inventoryApi.updateInventory(id, data);
    await fetchInventories();
    setEditing(null);
  };

  const handleDelete = async (id: string | number) => {
    await inventoryApi.deleteInventory(id);
    await fetchInventories();
  };

  return (
    <div>
      <h2 className="text-xl font-bold">
        {editing ? "Edit Inventory" : "Create Inventory"}
      </h2>
      <InventoryForm
        initialData={editing || undefined}
        onSubmit={(data) =>
          editing ? handleUpdate(editing.id, data) : handleCreate(data)
        }
        categories={categories} // Pass the categories to the form
      />

      <h2 className="text-xl font-bold mt-6">Existing Inventories</h2>
      <ul>
        {inventories.map((inv) => (
          <li key={inv.id} className="border p-2 m-1 flex justify-between items-center">
            <span>
              <strong>{inv.title}</strong>
              <p className="text-sm text-gray-400">{inv.description}</p>
            </span>
            <div>
              <button onClick={() => setEditing(inv)} className="px-2 py-1 bg-yellow-400 text-black rounded">
                Edit
              </button>
              <button onClick={() => handleDelete(inv.id)} className="px-2 py-1 bg-red-500 ml-2 text-white rounded">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InventoriesPage;