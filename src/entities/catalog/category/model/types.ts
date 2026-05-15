export interface CategoryApiResponse {
  id: number;
  name: string;
  slug: string;
  description: string;
  is_active: boolean;
  parent_id: number | null;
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
  createdAt?: string;
  updatedAt?: string;
}
