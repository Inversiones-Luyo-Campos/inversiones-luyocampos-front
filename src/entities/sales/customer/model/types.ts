export interface Customer {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  createdAt: string;
  ordersCount: number;
  totalSpent: number;
}

export interface GetCustomersParams {
  page?: number;
  limit?: number;
}
