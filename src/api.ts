import axios from "axios";
// The User type can now be imported correctly
import type { Inventory, Item, Tag, User, Category } from "./types";

const apiClient = axios.create({
  baseURL: "http://localhost:3001/api",
  withCredentials: true,
});

// INVENTORY API
export const inventoryApi = {
  getInventories: async (): Promise<Inventory[]> => {
    const res = await apiClient.get("/inventories");
    return res.data;
  },
  getLatest: async (): Promise<Inventory[]> => {
    const res = await apiClient.get("/inventories/latest");
    return res.data;
  },
  getPopular: async (): Promise<Inventory[]> => {
    const res = await apiClient.get("/inventories/popular");
    return res.data;
  },
  createInventory: async (data: Pick<Inventory, "title" | "description" | "categoryId">): Promise<Inventory> => {
    const payload = { ...data, categoryId: parseInt(data.categoryId, 10) };
    const res = await apiClient.post("/inventories", payload);
    return res.data;
  },
  // ADDED: updateInventory function
  updateInventory: async (id: string | number, data: Partial<Inventory>): Promise<Inventory> => {
    const res = await apiClient.put(`/inventories/${id}`, data);
    return res.data;
  },
  // ADDED: deleteInventory function
  deleteInventory: async (id: string | number): Promise<void> => {
    await apiClient.delete(`/inventories/${id}`);
  },
};

// CATEGORY API (for the form dropdown)
export const categoryApi = {
  getCategories: async (): Promise<Category[]> => {
    // NOTE: You must create a GET /api/categories endpoint on your backend for this to work
    const res = await apiClient.get('/categories');
    return res.data;
  }
}

// ITEM API (was missing)
export const itemApi = {
  getItems: async (): Promise<Item[]> => {
    const res = await apiClient.get("/items");
    return res.data;
  },
  createItem: async (data: Omit<Item, "id" | "createdAt" | "updatedAt">): Promise<Item> => {
    const res = await apiClient.post("/items", data);
    return res.data;
  },
  updateItem: async (id: string, data: Partial<Item>): Promise<Item> => {
    const res = await apiClient.put(`/items/${id}`, data);
    return res.data;
  },
  deleteItem: async (id: string): Promise<void> => {
    await apiClient.delete(`/items/${id}`);
  },
};

// TAGS API
export const tagsApi = {
  getTags: async (): Promise<Tag[]> => {
    const res = await apiClient.get("/tags");
    return res.data;
  }
};

// ... (userApi and adminApi remain the same)
export const userApi = {
  getOwnedInventories: async (): Promise<Inventory[]> => {
    const res = await apiClient.get("/user/owned");
    return res.data;
  },
  getAccessibleInventories: async (): Promise<Inventory[]> => {
    const res = await apiClient.get("/user/accessible");
    return res.data;
  }
}

export const adminApi = {
  getUsers: async (): Promise<User[]> => {
    const res = await apiClient.get("/admin/users");
    return res.data;
  },
  updateUsers: async (action: string, userIds: string[]): Promise<void> => {
    await apiClient.post("/admin/users/update", { action, userIds });
  }
};