// This interface defines a user based on your Prisma schema
export interface User {
  id: string;
  name: string | null;
  email: string | null;
  isAdmin: boolean;
  isBlocked: boolean;
}

// This defines the category for the dropdown
export interface Category {
  id: number;
  name: string;
}

// This defines a tag
export interface Tag {
  id: number;
  name: string;
}

// This type now matches all the custom fields from your backend
export interface Item {
  id: string;
  name: string;
  customId: string;
  inventoryId: string;
  createdAt: string;
  updatedAt: string;
  string1_val?: string | null;
  string2_val?: string | null;
  string3_val?: string | null;
  multiline1_val?: string | null;
  multiline2_val?: string | null;
  multiline3_val?: string | null;
  int1_val?: number | null;
  int2_val?: number | null;
  int3_val?: number | null;
  bool1_val?: boolean | null;
  bool2_val?: boolean | null;
  bool3_val?: boolean | null;
  doc1_val?: string | null; // Assuming doc URLs are strings
  doc2_val?: string | null;
  doc3_val?: string | null;
}

export interface Inventory {
  id: string;
  title: string;
  description?: string;
  categoryId: string;
  createdAt: string;
  creatorId: string;
  tags?: { tag: Tag }[];
  items?: Item[];
}