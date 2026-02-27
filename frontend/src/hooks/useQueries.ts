import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ContactEntry } from '../backend';

export function useGetContacts() {
  const { actor, isFetching } = useActor();

  return useQuery<ContactEntry[]>({
    queryKey: ['contacts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getContacts();
    },
    enabled: !!actor && !isFetching,
  });
}
