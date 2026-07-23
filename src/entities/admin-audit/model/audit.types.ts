export interface AuditLog {
  id: number;
  userId: number;
  action: string;
  route: string;
  payload: string | null;
  createdAt: string;
}

export interface GetAuditLogsParams {
  limit?: number;
  userId?: number;
  action?: string;
}
