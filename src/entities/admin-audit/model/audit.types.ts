export interface AuditLog {
  _id: string; // MongoDB usa ObjectId (string)
  adminName: string;
  adminEmail: string;
  action: string;
  route: string;
  payload: string | null;
  createdAt: string;
}

export interface GetAuditLogsParams {
  limit?: number;
  userId?: number;
  action?: string;
  startDate?: string;
  endDate?: string;
}
