export interface RecentOrder {
  id: number;
  customerName: string;
  totalAmount: number;
  status: string;
  createdAt: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalPendingBalance?: number;
  ordersWithBalanceCount?: number;
  totalGiftLoss?: number;
  giftItemsCount?: number;
  totalCustomers: number;
  pendingOrders: number;
  recentOrders: RecentOrder[];
}
