// src/api.ts

import type { Inventory, Item } from "./types";


let inventories: Inventory[] = [];
let items: Item[] = [];
let idCounter = 1;

export const api = {
  // Inventory CRUD
  getInventories: (): Inventory[] => inventories,
  getInventory: (id: number): Inventory | undefined =>
    inventories.find((inv) => inv.id === id),
  createInventory: (data: Omit<Inventory, "id">): Inventory => {
    const newInv = { ...data, id: idCounter++ };
    inventories.push(newInv);
    return newInv;
  },
  updateInventory: (id: number, data: Partial<Inventory>): Inventory | null => {
    const index = inventories.findIndex((inv) => inv.id === id);
    if (index === -1) return null;
    inventories[index] = { ...inventories[index], ...data };
    return inventories[index];
  },
  deleteInventory: (id: number): void => {
    inventories = inventories.filter((inv) => inv.id !== id);
  },

  // Item CRUD
  getItems: (): Item[] => items,
  getItem: (id: number): Item | undefined => items.find((it) => it.id === id),
  createItem: (data: Omit<Item, "id">): Item => {
    const newItem = { ...data, id: idCounter++ };
    items.push(newItem);
    return newItem;
  },
  updateItem: (id: number, data: Partial<Item>): Item | null => {
    const index = items.findIndex((it) => it.id === id);
    if (index === -1) return null;
    items[index] = { ...items[index], ...data };
    return items[index];
  },
  deleteItem: (id: number): void => {
    items = items.filter((it) => it.id !== id);
  },
};
