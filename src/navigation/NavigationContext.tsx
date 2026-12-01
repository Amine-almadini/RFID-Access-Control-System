import { createContext, useContext } from 'react';
import type { SectionId } from '../data/sections';

export type NavigationMode = 'presentation' | 'exploration';

export interface NavigationContextValue {
  current: SectionId;
  mode: NavigationMode;
  menuOpen: boolean;
  setMode: (mode: NavigationMode) => void;
  goTo: (id: SectionId) => void;
  openMenu: () => void;
  closeMenu: () => void;
}

export const NavigationContext = createContext<NavigationContextValue | null>(
  null,
);

export function useNavigation(): NavigationContextValue {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used inside a NavigationContext');
  }
  return context;
}
