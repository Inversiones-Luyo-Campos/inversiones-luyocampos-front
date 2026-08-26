export type PreferredSolution = 'CAMBIO' | 'REEMBOLSO';
export type TicketStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';

export interface Ticket {
  id: number;
  userId: number;
  orderId: number;
  reason: string;
  preferredSolution: PreferredSolution;
  evidenceUrl: string;
  status: TicketStatus;
  adminRejectionReason?: string;
  createdAt: string;
  updatedAt: string;
  customerId: number;
  
  order?: {
    id: number;
    status: string;
    totalAmount: number;
  };
  
  user?: {
    id: number;
    firstName?: string;
    lastName?: string;
    email?: string;
  };
  customerName?: string;
}

export interface TicketMessage {
  id: number;
  ticketId: number;
  userId: number;
  message: string;
  isAdmin: boolean;
  createdAt: string;
}

export interface CreateTicketPayload {
  orderId: number;
  reason: string;
  preferredSolution: PreferredSolution;
  evidenceUrl?: string;
  returnedItemIds?: number[];
}

export interface UpdateTicketStatusPayload {
  id: number;
  status: TicketStatus;
  adminRejectionReason?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
