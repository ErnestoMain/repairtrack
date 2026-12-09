import { useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { RepairContext } from './repairContext';

import { loadOrders, saveOrders } from '../utils/repairStorage';
import { canChangeStatus } from '../utils/repairStatus';

import type {
  RepairOrder,
  CreateRepairOrderInput,
  UpdateRepairOrderInput,
  UpdateRepairStatusInput,
} from '../types/repair';

interface RepairProviderProps {
  children: ReactNode;
}

function RepairProvider({
  children,
}: RepairProviderProps) {
  const [orders, setOrders] = useState(loadOrders);
  const latestOrders = useRef(orders);
  const [storageWarning, setStorageWarning] = useState(false);

  function commitOrders(nextOrders: RepairOrder[]) {
    latestOrders.current = nextOrders;
    setOrders(nextOrders);
    setStorageWarning(!saveOrders(nextOrders));
  }

  function generateFolio(): string {
    const folioNumbers = latestOrders.current.map((order) =>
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

    commitOrders([...latestOrders.current, newOrder]);

    return newOrder;
  }

  function getOrderById(
    id: string
  ): RepairOrder | undefined {
    return orders.find(
        (order) => order.id === id
    );
  }

  function updateOrder(
    id: string,
    input: UpdateRepairOrderInput
  ): void {
    const now = new Date().toISOString();

    commitOrders(
        latestOrders.current.map((order) =>
        order.id === id
            ? {
                ...order,
                technician:
                input.technician?.trim() || null,
                diagnosis: input.diagnosis.trim(),
                estimatedCost: input.estimatedCost,
                updatedAt: now,
            }
            : order
        )
    );
  }

  function updateOrderStatus(id: string, input: UpdateRepairStatusInput): boolean {
    const order = latestOrders.current.find((item) => item.id === id);
    if (!order || !canChangeStatus(order.status, input.status)) return false;

    const now = new Date().toISOString();
    const updatedOrder: RepairOrder = {
      ...order,
      status: input.status,
      updatedAt: now,
      history: [...order.history, {
        id: crypto.randomUUID(),
        status: input.status,
        date: now,
        notes: input.notes?.trim() || undefined,
      }],
    };
    commitOrders(latestOrders.current.map((item) => item.id === id ? updatedOrder : item));
    return true;
  }

  return (
    <RepairContext.Provider
      value={{
        orders,
        createOrder,
        getOrderById,
        updateOrder,
        updateOrderStatus,
        storageWarning,
      }}
    >
      {children}
    </RepairContext.Provider>
  );
}

export default RepairProvider;