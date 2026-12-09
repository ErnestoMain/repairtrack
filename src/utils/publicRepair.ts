import type { RepairOrder } from '../types/repair';

export function findPublicRepair(orders: RepairOrder[], folio: string) {
  const order = orders.find((item) => item.folio === folio.trim().toUpperCase());
  if (!order) return undefined;

  return {
    folio: order.folio,
    status: order.status,
    history: order.history.map(({ id, status, date }) => ({ id, status, date })),
  };
}
