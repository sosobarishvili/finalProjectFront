import React, { useEffect, useState } from "react";
import { itemApi } from "../api";
import ItemForm from "../components/ItemForm";
import type { Item } from "@/types";

// This component now requires an inventoryId to function correctly
interface Props {
  inventoryId: string;
}

const ItemsPage: React.FC<Props> = ({ inventoryId }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [editing, setEditing] = useState<Item | null>(null);

  // Load items when component mounts
  useEffect(() => {
    fetchItems();
  }, [inventoryId]); // Refetch if the inventoryId changes

  const fetchItems = async () => {
    // In a real app, you'd fetch items for a *specific* inventory
    // For now, we fetch all, but the form will use the correct inventoryId
    const data = await itemApi.getItems();
    // Filter items for this specific inventory
    setItems(data.filter(item => item.inventoryId === inventoryId));
  };

  const handleCreate = async (data: Omit<Item, "id" | "createdAt" | "updatedAt">) => {
    await itemApi.createItem(data);
    fetchItems();
  };

  // ✅ FIX: The id is a string
  const handleUpdate = async (id: string, data: Partial<Item>) => {
    await itemApi.updateItem(id, data);
    fetchItems();
    setEditing(null);
  };

  // ✅ FIX: The id is a string
  const handleDelete = async (id: string) => {
    await itemApi.deleteItem(id);
    fetchItems();
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Items</h2>
      <ItemForm
        key={editing?.id ?? 'new'} // Re-render form when editing changes
        inventoryId={inventoryId} // Pass inventoryId to the form
        initialData={editing || undefined}
        onSubmit={(data) =>
          editing ? handleUpdate(editing.id, data) : handleCreate(data)
        }
      />
      <ul>
        {items.map((it) => (
          <li key={it.id} className="border p-2 m-1 flex justify-between">
            <span>
              {/* ✅ FIX: Removed quantity, showing customId instead */}
              <strong>{it.name}</strong> (ID: {it.customId})
            </span>
            <div>
              <button onClick={() => setEditing(it)} className="px-2 bg-yellow-400">
                Edit
              </button>
              {/* ✅ FIX: it.id is correctly passed as a string */}
              <button onClick={() => handleDelete(it.id)} className="px-2 bg-red-500 ml-2 text-white">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ItemsPage;