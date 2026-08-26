export interface CategoryApiResponse {
  id: number;
  name: string;
  slug: string;
  description: string;
  is_active: boolean;
  parent_id: number | null;
  catalog_id?: number;
  catalog_name?: string;
  prefix?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  isActive: boolean;
  parentId: number | null;
  catalogId?: number;
  catalog_name?: string;
  prefix?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCategoryPayload {
  name: string;
  slug: string;
  description?: string;
  catalog_id: number;
  prefix?: string;
}

export interface UpdateCategoryPayload {
  name?: string;
  slug?: string;
  description?: string;
  catalog_id?: number;
  prefix?: string;
  is_active?: boolean;
}
