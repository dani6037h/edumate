import { useSyncExternalStore } from 'react';
import { store } from './appStore';

export function useAppStore() {
  return useSyncExternalStore(store.subscribe, store.getState, store.getState);
}
