export interface ComplaintPayload {
  consumerName: string;
  documentType: string;
  documentNumber: string;
  phone: string;
  email: string;
  address: string;
  contractedGoodType: string;
  claimedAmount: number;
  contractedGoodDescription: string;
  type: string;
  details: string;
  consumerRequest: string;
}

export interface Complaint extends ComplaintPayload {
  trackingCode: string;
  status: 'PENDING' | 'RESOLVED';
  adminResponse?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface ComplaintsResponse {
  data: Complaint[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
