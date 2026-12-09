import type { StatusHistory } from '../types/repair';
import { formatDateTime } from '../utils/formatters';
import StatusBadge from './StatusBadge';

function RepairTimeline({ history }: { history: StatusHistory[] }) {
  if (!history.length) return <p>Todavía no hay movimientos.</p>;

  return (
    <ol className="repair-timeline">
      {history.map((entry) => (
        <li key={entry.id}>
          <StatusBadge status={entry.status} />
          <time dateTime={entry.date}>{formatDateTime(entry.date)}</time>
          {entry.notes && <p>{entry.notes}</p>}
        </li>
      ))}
    </ol>
  );
}

export default RepairTimeline;
