import type { RepairStatus } from '../types/repair';

import { repairStatusConfig } from '../utils/repairStatus';

interface StatusBadgeProps {
  status: RepairStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
  const config = repairStatusConfig[status];

  return (
    <span
      className="status-badge"
      style={{
        color: config.color,
        backgroundColor: config.background,
      }}
    >
      <span
        className="status-dot"
        style={{
          backgroundColor: config.color,
        }}
      />

      {config.label}
    </span>
  );
}

export default StatusBadge;