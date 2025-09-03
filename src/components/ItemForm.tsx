import type { Item } from "@/types";
import React, { useState } from "react";

interface Props {
  inventoryId: string; // Needs to know which inventory to add the item to
  initialData?: Item;
  onSubmit: (data: Omit<Item, "id" | "createdAt" | "updatedAt">) => void;
}

const ItemForm: React.FC<Props> = ({ inventoryId, initialData, onSubmit }) => {
  const [name, setName] = useState(initialData?.name || "");
  const [customId, setCustomId] = useState(initialData?.customId || "");
  // Add more state here for other custom fields if needed (e.g., string1_val)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !customId.trim()) {
      alert("Item Name and Custom ID are required.");
      return;
    }

    // ✅ FIX: Submit the correct data structure
    onSubmit({
      name,
      customId,
      inventoryId,
      // You would include other fields like string1_val here if the form had inputs for them
    });

    // Clear form only if creating a new item
    if (!initialData) {
      setName("");
      setCustomId("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded mb-4 flex flex-col gap-3">
      {/* ✅ FIX: Inputs for name and customId */}
      <input type="text" placeholder="Item Name" value={name} onChange={(e) => setName(e.target.value)} className="border p-2" required />
      <input type="text" placeholder="Custom ID (e.g., SKU, Asset Tag)" value={customId} onChange={(e) => setCustomId(e.target.value)} className="border p-2" required />

      {/* You can add inputs for your other custom fields here */}
      {/* Example:
        <input type="text" placeholder="String Field 1" className="border p-2"/>
      */}

      <button type="submit" className="bg-green-500 text-white px-3 py-2 rounded">
        {initialData ? "Update Item" : "Create Item"}
      </button>
    </form>
  );
};

export default ItemForm;