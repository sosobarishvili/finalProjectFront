// src/types.ts
export interface Item {
  id: number;
  name: string;
  description: string;
  quantity: number;
}

export interface Inventory {
  id: number;
  name: string;
  location: string;
  items: Item[];
}
