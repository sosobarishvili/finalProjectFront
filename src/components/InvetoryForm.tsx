import type { Inventory } from "@/types";
import React, { useState } from "react";


interface Props {
  initialData?: Inventory;
  onSubmit: (data: Omit<Inventory, "id">) => void;
}

const InventoryForm: React.FC<Props> = ({ initialData, onSubmit }) => {
  const [name, setName] = useState(initialData?.name || "");
  const [location, setLocation] = useState(initialData?.location || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !location.trim()) return;
    onSubmit({ name, location, items: initialData?.items || [] });
    setName("");
    setLocation("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded">
      <input
        type="text"
        placeholder="Inventory Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 m-1"
      />
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="border p-2 m-1"
      />
      <button type="submit" className="bg-blue-500 text-white px-3 py-1">
        {initialData ? "Update" : "Create"} Inventory
      </button>
    </form>
  );
};

export default InventoryForm;
