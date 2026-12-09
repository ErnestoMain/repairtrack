import type { RepairStatus } from '../types/repair';

interface StatusConfig {
  label: string;
  color: string;
  background: string;
  chartColor: string;
}

export const repairStatusConfig: Record<
  RepairStatus,
  StatusConfig
> = {
  received: {
    label: 'Recibido',
    color: '#475569',
    background: '#f1f5f9',
    chartColor: '#94a3b8',
  },

  diagnosis: {
    label: 'En diagnóstico',
    color: '#0369a1',
    background: '#e0f2fe',
    chartColor: '#60a5fa',
  },

  awaiting_authorization: {
    label: 'Esperando autorización',
    color: '#92400e',
    background: '#fef3c7',
    chartColor: '#f59e0b',
  },

  repairing: {
    label: 'En reparación',
    color: '#1d4ed8',
    background: '#dbeafe',
    chartColor: '#2563eb',
  },

  testing: {
    label: 'En pruebas',
    color: '#6d28d9',
    background: '#ede9fe',
    chartColor: '#8b5cf6',
  },

  ready: {
    label: 'Listo para entrega',
    color: '#166534',
    background: '#dcfce7',
    chartColor: '#22c55e',
  },

  delivered: {
    label: 'Entregado',
    color: '#334155',
    background: '#e2e8f0',
    chartColor: '#64748b',
  },
};

export const repairStatusFlow: RepairStatus[] = [
  'received',
  'diagnosis',
  'awaiting_authorization',
  'repairing',
  'testing',
  'ready',
  'delivered',
];

const allowedStatusTransitions: Record<RepairStatus, readonly RepairStatus[]> = {
  received: ['diagnosis'],
  diagnosis: ['awaiting_authorization', 'repairing', 'ready'],
  awaiting_authorization: ['diagnosis', 'repairing', 'ready'],
  repairing: ['diagnosis', 'testing'],
  testing: ['repairing', 'ready'],
  ready: ['repairing', 'delivered'],
  delivered: [],
};

export function getAllowedStatuses(status: RepairStatus): readonly RepairStatus[] {
  return allowedStatusTransitions[status];
}

export function canChangeStatus(current: RepairStatus, next: RepairStatus): boolean {
  return getAllowedStatuses(current).includes(next);
}