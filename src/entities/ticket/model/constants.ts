import { TicketStatus } from './types';

export const TICKET_STATUS_MAPPER: Record<TicketStatus, string> = {
  PENDING: 'Pendiente',
  APPROVED: 'Aprobado',
  REJECTED: 'Rechazado',
  COMPLETED: 'Completado',
};
