import type {
  RepairOrder,
  RepairStatus,
} from '../types/repair';

import { repairStatusFlow } from '../utils/repairStatus';

function createMockOrder(
  id: number,
  customerName: string,
  brand: string,
  model: string,
  reportedIssue: string,
  status: RepairStatus,
  estimatedCost: number | null
): RepairOrder {
  const createdAt = new Date(
    Date.UTC(2026, 11, id - 3, 16)
  ).toISOString();

  const statusIndex = repairStatusFlow.indexOf(status);

  const history = repairStatusFlow
    .slice(0, statusIndex + 1)
    .map((currentStatus, index) => ({
      id: `history-${id}-${index}`,
      status: currentStatus,
      date: new Date(
        new Date(createdAt).getTime() +
          index * 3600000
      ).toISOString(),
    }));

  return {
    id: `order-${id}`,
    folio: `RT-${String(id).padStart(4, '0')}`,

    customer: {
      id: `customer-${id}`,
      name: customerName,
      phone: `000000${String(id).padStart(4, '0')}`,
    },

    device: {
      id: `device-${id}`,
      brand,
      model,
      reportedIssue,
      physicalCondition: 'Desgaste normal de uso',
    },

    status,

    technician:
      status === 'received'
        ? null
        : 'Daniel Hernández',

    diagnosis:
      statusIndex >= 2
        ? reportedIssue
        : '',

    estimatedCost,
    createdAt,

    updatedAt:
      history[history.length - 1].date,

    history,
  };
}

export const mockOrders: RepairOrder[] = [
  createMockOrder(
    1,
    'José Martínez',
    'Apple',
    'iPhone 11',
    'Pantalla dañada',
    'delivered',
    1200
  ),

  createMockOrder(
    2,
    'Laura Sánchez',
    'Samsung',
    'Galaxy A34',
    'No carga',
    'ready',
    650
  ),

  createMockOrder(
    3,
    'Pedro Ramírez',
    'Motorola',
    'Moto G84',
    'Falla de batería',
    'repairing',
    800
  ),

  createMockOrder(
    4,
    'María Hernández',
    'Apple',
    'iPhone 12',
    'Problemas de audio',
    'testing',
    950
  ),

  createMockOrder(
    5,
    'Luis González',
    'Xiaomi',
    'Redmi Note 13',
    'No enciende',
    'awaiting_authorization',
    1100
  ),

  createMockOrder(
    6,
    'Sofía Torres',
    'Samsung',
    'Galaxy S22',
    'Pantalla parpadea',
    'diagnosis',
    null
  ),

  createMockOrder(
    7,
    'Diego Flores',
    'Motorola',
    'Moto G54',
    'Puerto de carga dañado',
    'received',
    null
  ),

  createMockOrder(
    8,
    'Miguel Pérez',
    'Xiaomi',
    'Redmi Note 12',
    'Batería deteriorada',
    'ready',
    700
  ),

  createMockOrder(
    9,
    'Ana López',
    'Samsung',
    'Galaxy A54',
    'Pantalla rota',
    'repairing',
    1450
  ),

  createMockOrder(
    10,
    'Carlos Méndez',
    'Apple',
    'iPhone 13',
    'No reconoce la SIM',
    'received',
    null
  ),
];