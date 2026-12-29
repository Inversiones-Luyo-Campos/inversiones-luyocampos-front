export interface Customer {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  registeredAt: string;
  ordersCount: number;
  totalSpent: number;
}

export interface GetCustomersParams {
  page?: number;
  limit?: number;
  search?: string;
}
