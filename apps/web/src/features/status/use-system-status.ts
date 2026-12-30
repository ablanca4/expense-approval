import { systemStatusSchema } from '@expenses/shared';
import { useQuery } from '@tanstack/react-query';
import { apiGet } from '../../lib/api-client';

export function useSystemStatus() {
  return useQuery({
    queryKey: ['system-status'],
    queryFn: () => apiGet('/api/status', systemStatusSchema),
  });
}
