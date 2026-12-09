import { useState } from 'react';
import type { ReactNode } from 'react';

import { RepairContext } from './repairContext';

import { mockOrders } from '../data/mockOrders';

import type {
  RepairOrder,
  CreateRepairOrderInput,
} from '../types/repair';

interface RepairProviderProps {
  children: ReactNode;
}

function RepairProvider({
  children,
}: RepairProviderProps) {
  const [orders, setOrders] = useState<RepairOrder[]>(
    mockOrders
  );

  function generateFolio(): string {
    const folioNumbers = orders.map((order) =>
      Number(order.folio.replace('RT-', ''))
    );

    const nextNumber =
      Math.max(0, ...folioNumbers) + 1;

    return `RT-${String(nextNumber).padStart(4, '0')}`;
  }

  function createOrder(
    input: CreateRepairOrderInput
  ): RepairOrder {
    const now = new Date().toISOString();

    const newOrder: RepairOrder = {
      id: crypto.randomUUID(),

      folio: generateFolio(),

      customer: {
        id: crypto.randomUUID(),
        name: input.customerName.trim(),
        phone: input.customerPhone.trim(),
        email:
          input.customerEmail?.trim() || undefined,
      },

      device: {
        id: crypto.randomUUID(),
        brand: input.brand.trim(),
        model: input.model.trim(),
        imei: input.imei?.trim() || undefined,
        reportedIssue: input.reportedIssue.trim(),
        physicalCondition:
          input.physicalCondition.trim(),
      },

      status: 'received',

      technician: null,

      diagnosis: '',

      estimatedCost: null,

      createdAt: now,

      updatedAt: now,

      history: [
        {
          id: crypto.randomUUID(),
          status: 'received',
          date: now,
          notes: 'Equipo recibido en el taller.',
        },
      ],
    };

    setOrders((previousOrders) => [
      ...previousOrders,
      newOrder,
    ]);

    return newOrder;
  }

  return (
    <RepairContext.Provider
      value={{
        orders,
        createOrder,
      }}
    >
      {children}
    </RepairContext.Provider>
  );
}

export default RepairProvider;