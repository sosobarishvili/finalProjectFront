import type { Item } from "@/types";
import React, { useState } from "react";


interface Props {
  initialData?: Item;
  onSubmit: (data: Omit<Item, "id">) => void;
}

const ItemForm: React.FC<Props> = ({ initialData, onSubmit }) => {
  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [quantity, setQuantity] = useState(initialData?.quantity || 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || quantity < 0) return;
    onSubmit({ name, description, quantity });
    setName("");
    setDescription("");
    setQuantity(0);
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded">
      <input
        type="text"
        placeholder="Item Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 m-1"
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 m-1"
      />
      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="border p-2 m-1"
      />
      <button type="submit" className="bg-green-500 text-white px-3 py-1">
        {initialData ? "Update" : "Create"} Item
      </button>
    </form>
  );
};

export default ItemForm;
