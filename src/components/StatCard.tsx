import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant: 'primary' | 'warning' | 'success' | 'neutral';
}

function StatCard({
  title,
  value,
  icon: Icon,
  variant,
}: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <div className={`stat-icon stat-icon-${variant}`}>
          <Icon size={24} />
        </div>
      </div>

      <div className="stat-card-content">
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
    </article>
  );
}

export default StatCard;