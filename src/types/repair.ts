export type RepairStatus =
  | 'received'
  | 'diagnosis'
  | 'awaiting_authorization'
  | 'repairing'
  | 'testing'
  | 'ready'
  | 'delivered';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
}

export interface Device {
  id: string;
  brand: string;
  model: string;
  imei?: string;
  reportedIssue: string;
  physicalCondition: string;
}

export interface StatusHistory {
  id: string;
  status: RepairStatus;
  date: string;
  notes?: string;
}

export interface RepairOrder {
  id: string;
  folio: string;
  customer: Customer;
  device: Device;
  status: RepairStatus;
  technician: string | null;
  diagnosis: string;
  estimatedCost: number | null;
  createdAt: string;
  updatedAt: string;
  history: StatusHistory[];
}

export interface CreateRepairOrderInput {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;

  brand: string;
  model: string;
  imei?: string;

  reportedIssue: string;
  physicalCondition: string;
}

export interface UpdateRepairOrderInput {
  technician: string | null;
  diagnosis: string;
  estimatedCost: number | null;
}

export interface UpdateRepairStatusInput {
  status: RepairStatus;
  notes?: string;
}

export interface RepairContextType {
  storageWarning: boolean;
  updateOrderStatus: (id: string, input: UpdateRepairStatusInput) => boolean;
  orders: RepairOrder[];

  createOrder: (
    input: CreateRepairOrderInput
  ) => RepairOrder;

  getOrderById: (
    id: string
  ) => RepairOrder | undefined;

  updateOrder: (
    id: string,
    input: UpdateRepairOrderInput
  ) => void;
}