import { useContext } from 'react';

import { RepairContext } from '../context/repairContext';

export function useRepairs() {
  const context = useContext(RepairContext);

  if (!context) {
    throw new Error(
      'useRepairs must be used within a RepairProvider'
    );
  }

  return context;
}