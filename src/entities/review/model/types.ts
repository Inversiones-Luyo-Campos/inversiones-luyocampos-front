export interface Review {
  id: number;
  productId: number;
  customerId: number;
  customerName?: string;
  rating: number;
  comment?: string;
  createdAt: string;
  updatedAt: string;
  product?: {
    id: number;
    name: string;
    images?: { id: number; url: string; color: string | null }[];
  };
  customer?: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
  };
}

export interface ReviewApiResponse {
  id: number;
  productId: number;
  customerId: number;
  customerName?: string;
  rating: number;
  comment?: string;
  createdAt: string;
  updatedAt: string;
  product?: {
    id: number;
    name: string;
    images?: { id: number; url: string; color: string | null }[];
  };
  customer?: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
  };
}



export interface CreateReviewPayload {
  productId: number;
  rating: number;
  comment?: string;
}

export interface UpdateReviewPayload {
  rating?: number;
  comment?: string;
}
