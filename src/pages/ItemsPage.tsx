import React, { useState } from "react";
import { api } from "../api";
import ItemForm from "../components/ItemForm";
import type { Item } from "@/types";

const ItemsPage: React.FC = () => {
  const [items, setItems] = useState<Item[]>(api.getItems());
  const [editing, setEditing] = useState<Item | null>(null);

  const handleCreate = (data: Omit<Item, "id">) => {
    api.createItem(data);
    setItems(api.getItems());
  };

  const handleUpdate = (id: number, data: Omit<Item, "id">) => {
    api.updateItem(id, data);
    setItems(api.getItems());
    setEditing(null);
  };

  const handleDelete = (id: number) => {
    api.deleteItem(id);
    setItems(api.getItems());
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Items</h2>
      <ItemForm
        initialData={editing || undefined}
        onSubmit={(data) =>
          editing ? handleUpdate(editing.id, data) : handleCreate(data)
        }
      />

      <ul>
        {items.map((it) => (
          <li key={it.id} className="border p-2 m-1 flex justify-between">
            <span>{it.name} ({it.quantity})</span>
            <div>
              <button onClick={() => setEditing(it)} className="px-2 bg-yellow-400">Edit</button>
              <button onClick={() => handleDelete(it.id)} className="px-2 bg-red-500 ml-2 text-white">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ItemsPage;
