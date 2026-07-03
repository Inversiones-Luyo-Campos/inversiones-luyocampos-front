export interface SalesReportDataPoint {
  date: string;
  revenue: number;
  ordersCount: number;
}

export interface GetSalesReportParams {
  startDate?: string;
  endDate?: string;
  groupBy?: 'day' | 'month';
}
