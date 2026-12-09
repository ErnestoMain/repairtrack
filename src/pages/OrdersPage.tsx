import { useState } from 'react';

import {
  Plus,
  Search,
  SearchX,
  Eye,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';

import { useRepairs } from '../hooks/useRepairs';

import type { RepairStatus } from '../types/repair';

import {
  repairStatusConfig,
  repairStatusFlow,
} from '../utils/repairStatus';

import {
  formatDate,
  formatCurrency,
} from '../utils/formatters';

import { normalizeText } from '../utils/search';

import '../styles/components.css';
import '../styles/orders.css';

type StatusFilter = RepairStatus | 'all';

type SortOrder = 'recent' | 'oldest';

const PAGE_SIZE = 5;

function OrdersPage() {
  const { orders } = useRepairs();

  const [search, setSearch] = useState('');

  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>('all');

  const [sortOrder, setSortOrder] =
    useState<SortOrder>('recent');

  const [currentPage, setCurrentPage] =
    useState(1);

  const normalizedSearch = normalizeText(search);

  const filteredOrders = orders
    .filter((order) => {
      const searchableText = normalizeText(
        [
          order.folio,
          order.customer.name,
          order.device.brand,
          order.device.model,
        ].join(' ')
      );

      const matchesSearch =
        searchableText.includes(normalizedSearch);

      const matchesStatus =
        statusFilter === 'all' ||
        order.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      return sortOrder === 'recent'
        ? dateB - dateA
        : dateA - dateB;
    });

  const totalResults = filteredOrders.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalResults / PAGE_SIZE)
  );

  const activePage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (activePage - 1) * PAGE_SIZE;

  const endIndex = startIndex + PAGE_SIZE;

  const paginatedOrders = filteredOrders.slice(
    startIndex,
    endIndex
  );

  function clearFilters() {
    setSearch('');
    setStatusFilter('all');
    setSortOrder('recent');
    setCurrentPage(1);
  }

  return (
    <>
      <PageHeader
        title="Órdenes de reparación"
        description="Administra las órdenes de servicio del taller."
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

      {/* Filtros de búsqueda */}

      <section
        className="orders-filters"
        aria-label="Filtros de órdenes"
      >
        <div className="orders-search">
          <label htmlFor="orderSearch">
            Buscar orden
          </label>

          <div className="search-input-container">
            <Search size={18} />

            <input
              id="orderSearch"
              type="search"
              placeholder="Buscar por folio, cliente o dispositivo..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="statusFilter">
            Estado
          </label>

          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(
                event.target.value as StatusFilter
              );

              setCurrentPage(1);
            }}
          >
            <option value="all">
              Todos los estados
            </option>

            {repairStatusFlow.map((status) => (
              <option
                key={status}
                value={status}
              >
                {repairStatusConfig[status].label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="sortOrder">
            Ordenamiento
          </label>

          <select
            id="sortOrder"
            value={sortOrder}
            onChange={(event) => {
              setSortOrder(
                event.target.value as SortOrder
              );

              setCurrentPage(1);
            }}
          >
            <option value="recent">
              Más recientes
            </option>

            <option value="oldest">
              Más antiguas
            </option>
          </select>
        </div>
      </section>

      {/* Tabla de órdenes */}

      <section className="orders-card">
        <div className="orders-card-header">
          <div>
            <h2>Órdenes registradas</h2>

            <p>
              Consulta las reparaciones del taller.
            </p>
          </div>

          <span className="orders-count">
            {totalResults}{' '}
            {totalResults === 1
              ? 'resultado'
              : 'resultados'}
          </span>
        </div>

        {totalResults > 0 ? (
          <>
            <div className="table-container">
              <table className="data-table orders-table">
                <thead>
                  <tr>
                    <th>Folio</th>
                    <th>Cliente</th>
                    <th>Dispositivo</th>
                    <th>Estado</th>
                    <th>Presupuesto</th>
                    <th>Fecha de ingreso</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="folio-cell">
                        {order.folio}
                      </td>

                      <td>
                        <div className="table-cell-info">
                          <strong>
                            {order.customer.name}
                          </strong>

                          <span>
                            {order.customer.phone}
                          </span>
                        </div>
                      </td>

                      <td>
                        <div className="table-cell-info">
                          <strong>
                            {order.device.brand}{' '}
                            {order.device.model}
                          </strong>

                          <span className="table-issue">
                            {order.device.reportedIssue}
                          </span>
                        </div>
                      </td>

                      <td>
                        <StatusBadge
                          status={order.status}
                        />
                      </td>

                      <td>
                        {formatCurrency(
                          order.estimatedCost
                        )}
                      </td>

                      <td>
                        {formatDate(order.createdAt)}
                      </td>

                      <td>
                        <Link
                        to={`/orders/${order.id}`}
                        className="order-action-button"
                        title={`Consultar orden ${order.folio}`}
                        >
                        <Eye size={16} />
                        Ver
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginación */}

            <div className="orders-pagination">
              <p>
                Mostrando {startIndex + 1}–
                {Math.min(endIndex, totalResults)} de{' '}
                {totalResults} órdenes
              </p>

              <div className="pagination-controls">
                <button
                  type="button"
                  className="pagination-button"
                  aria-label="Página anterior"
                  disabled={activePage === 1}
                  onClick={() =>
                    setCurrentPage(activePage - 1)
                  }
                >
                  <ChevronLeft size={18} />
                </button>

                <span className="pagination-page">
                  Página {activePage} de {totalPages}
                </span>

                <button
                  type="button"
                  className="pagination-button"
                  aria-label="Página siguiente"
                  disabled={activePage === totalPages}
                  onClick={() =>
                    setCurrentPage(activePage + 1)
                  }
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="orders-empty">
            <div className="orders-empty-icon">
              {orders.length === 0 ? (
                <ClipboardList size={32} />
              ) : (
                <SearchX size={32} />
              )}
            </div>

            <h3>
              {orders.length === 0
                ? 'No hay órdenes registradas'
                : 'No se encontraron órdenes'}
            </h3>

            <p>
              {orders.length === 0
                ? 'Registra un dispositivo para crear tu primera orden de reparación.'
                : 'Intenta modificar los filtros o utilizar otro término de búsqueda.'}
            </p>

            {orders.length === 0 ? (
              <Link
                to="/devices/new"
                className="primary-button"
              >
                <Plus size={18} />
                Registrar equipo
              </Link>
            ) : (
              <button
                type="button"
                className="secondary-button"
                onClick={clearFilters}
              >
                Limpiar filtros
              </button>
            )}
          </div>
        )}
      </section>
    </>
  );
}

export default OrdersPage;