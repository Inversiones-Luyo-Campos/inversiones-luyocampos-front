export interface ContactRequest {
  name: string;
  email: string;
  message: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface ContactMessagesResponse {
  data: ContactMessage[];
  total: number;
}

export interface GetMessagesArgs {
  page?: number;
  limit?: number;
  is_read?: boolean;
}
