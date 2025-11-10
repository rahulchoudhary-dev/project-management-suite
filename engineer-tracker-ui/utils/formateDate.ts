import { format } from 'date-fns';

export const formatDate = (dateStr?: string) =>
  dateStr ? format(new Date(dateStr), 'yyyy-MM-dd') : 'PP';
