import { mockOrders } from '../data/mockOrders';
import type { RepairOrder, RepairStatus } from '../types/repair';
import { repairStatusFlow } from './repairStatus';

const storageKey = 'repairtrack_orders';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function hasText(record: Record<string, unknown>, fields: string[]): boolean {
  return fields.every((field) => typeof record[field] === 'string');
}

function isOptionalText(value: unknown): boolean {
  return value === undefined || typeof value === 'string';
}

function isStatus(value: unknown): value is RepairStatus {
  return repairStatusFlow.some((status) => status === value);
}

function isDate(value: unknown): boolean {
  return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

function isOrder(value: unknown): value is RepairOrder {
  if (!isRecord(value)) return false;

  const { customer, device, history, estimatedCost, technician } = value;
  return hasText(value, ['id', 'diagnosis']) &&
    typeof value.folio === 'string' && /^RT-\d{4,}$/.test(value.folio) &&
    isStatus(value.status) &&
    isDate(value.createdAt) && isDate(value.updatedAt) &&
    (technician === null || typeof technician === 'string') &&
    (estimatedCost === null || (typeof estimatedCost === 'number' && Number.isFinite(estimatedCost))) &&
    isRecord(customer) && hasText(customer, ['id', 'name', 'phone']) && isOptionalText(customer.email) &&
    isRecord(device) && hasText(device, ['id', 'brand', 'model', 'reportedIssue', 'physicalCondition']) &&
    isOptionalText(device.imei) &&
    Array.isArray(history) && history.every((entry: unknown) =>
      isRecord(entry) && hasText(entry, ['id']) && isStatus(entry.status) &&
      isDate(entry.date) && isOptionalText(entry.notes)
    );
}

export function loadOrders(): RepairOrder[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw === null) return mockOrders;

    const saved: unknown = JSON.parse(raw);
    if (Array.isArray(saved) && saved.every(isOrder)) return saved;
  } catch {
    // The demo remains usable when the browser blocks storage or JSON is invalid.
  }

  return mockOrders;
}

export function saveOrders(orders: RepairOrder[]): boolean {
  try {
    localStorage.setItem(storageKey, JSON.stringify(orders));
    return true;
  } catch {
    return false;
  }
}
