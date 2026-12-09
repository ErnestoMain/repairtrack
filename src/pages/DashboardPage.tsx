import {
  ClipboardList,
  Clock,
  PackageCheck,
  CheckCircle2,
  Plus,
  ArrowRight,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';

import { useRepairs } from '../hooks/useRepairs';

import {
  repairStatusConfig,
  repairStatusFlow,
} from '../utils/repairStatus';

import '../styles/components.css';
import '../styles/dashboard.css';

function DashboardPage() {
  const { orders } = useRepairs();

  const totalOrders = orders.length;

  const inProgress = orders.filter(
    (order) =>
      order.status !== 'ready' &&
      order.status !== 'delivered'
  ).length;

  const readyOrders = orders.filter(
    (order) => order.status === 'ready'
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === 'delivered'
  ).length;

  const statusDistribution = repairStatusFlow.map(
    (status) => ({
      status,
      count: orders.filter(
        (order) => order.status === status
      ).length,
      ...repairStatusConfig[status],
    })
  );

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Resumen general de las reparaciones del taller."
        action={
          <Link
            to="/devices/new"
            className="primary-button"
          >
            <Plus size={18} />
            Registrar equipo
          </Link>
        }
      />

      <section
        className="dashboard-stats"
        aria-label="Estadísticas generales"
      >
        <StatCard
          title="Total de órdenes"
          value={totalOrders}
          icon={ClipboardList}
          variant="primary"
        />

        <StatCard
          title="En proceso"
          value={inProgress}
          icon={Clock}
          variant="warning"
        />

        <StatCard
          title="Listas para entrega"
          value={readyOrders}
          icon={PackageCheck}
          variant="success"
        />

        <StatCard
          title="Entregadas"
          value={deliveredOrders}
          icon={CheckCircle2}
          variant="neutral"
        />
      </section>

      <section className="dashboard-card">
        <div className="dashboard-card-header">
          <div>
            <h2>Distribución de reparaciones</h2>

            <p>
              Órdenes agrupadas por su estado actual.
            </p>
          </div>
        </div>

        {totalOrders > 0 ? (
          <div
            className="distribution-bar"
            aria-hidden="true"
          >
            {statusDistribution.map((item) => (
              <div
                key={item.status}
                style={{
                  width: `${
                    (item.count / totalOrders) * 100
                  }%`,
                  backgroundColor: item.chartColor,
                }}
                title={`${item.label}: ${item.count}`}
              />
            ))}
          </div>
        ) : (
          <p>No hay órdenes registradas.</p>
        )}

        <div className="distribution-legend">
          {statusDistribution.map((item) => (
            <div
              key={item.status}
              className="legend-item"
            >
              <span
                className="legend-dot"
                style={{
                  backgroundColor: item.chartColor,
                }}
              />

              <span>{item.label}</span>
              <strong>{item.count}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="dashboard-card recent-orders">
        <div className="dashboard-card-header">
          <div>
            <h2>Reparaciones recientes</h2>

            <p>
              Últimas órdenes registradas en el taller.
            </p>
          </div>

          <Link
            to="/orders"
            className="text-link"
          >
            Ver todas
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Cliente</th>
                <th>Dispositivo</th>
                <th>Estado</th>
                <th>Fecha de ingreso</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="folio-cell">
                    {order.folio}
                  </td>

                  <td>{order.customer.name}</td>

                  <td>
                    {order.device.brand}{' '}
                    {order.device.model}
                  </td>

                  <td>
                    <StatusBadge status={order.status} />
                  </td>

                  <td>
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString('es-MX', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                </tr>
              ))}

              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={5}>
                    No hay órdenes registradas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default DashboardPage;