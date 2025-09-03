import React, { useState, useEffect } from "react";
import type { Inventory, Category } from "@/types"; // Assume Category type exists in types.ts

interface Props {
  initialData?: Inventory;
  onSubmit: (data: Pick<Inventory, "title" | "description" | "categoryId">) => void;
  categories: Category[]; // Pass categories as a prop
}

const InventoryForm: React.FC<Props> = ({ initialData, onSubmit, categories }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || "");
      setDescription(initialData.description || "");
      setCategoryId(initialData.categoryId || "");
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !categoryId) {
      alert("Title and Category are required.");
      return;
    }
    onSubmit({ title, description, categoryId });
    if (!initialData) {
      setTitle("");
      setDescription("");
      setCategoryId("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded mb-4 flex flex-col gap-3">
      <input type="text" placeholder="Inventory Title" value={title} onChange={(e) => setTitle(e.target.value)} className="border p-2" required />
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2" />

      {/* Change text input to a dropdown select */}
      <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="border p-2" required>
        <option value="" disabled>Select a Category</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>

      <button type="submit" className="bg-blue-500 text-white px-3 py-2 rounded">
        {initialData ? "Update" : "Create"} Inventory
      </button>
    </form>
  );
};

export default InventoryForm;