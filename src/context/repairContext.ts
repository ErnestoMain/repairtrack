import { createContext } from 'react';

import type {
  RepairContextType,
} from '../types/repair';

export const RepairContext = createContext<
  RepairContextType | undefined
>(undefined);