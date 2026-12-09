import { useState } from 'react';
import type { FormEvent } from 'react';

import {
  ArrowLeft,
  UserRound,
  Smartphone,
  Wrench,
  Save,
  RotateCcw,
  CheckCircle2,
  FileSearch,
} from 'lucide-react';

import {
  Link,
  useParams,
} from 'react-router-dom';

import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';

import { useRepairs } from '../hooks/useRepairs';

import type { RepairOrder } from '../types/repair';

import {
  formatDateTime,
} from '../utils/formatters';

import '../styles/components.css';
import '../styles/order-detail.css';

interface OrderDetailContentProps {
  order: RepairOrder;
}

function OrderDetailContent({
  order,
}: OrderDetailContentProps) {
  const { updateOrder } = useRepairs();

  const [technician, setTechnician] = useState(
    order.technician ?? ''
  );

  const [diagnosis, setDiagnosis] = useState(
    order.diagnosis
  );

  const [estimatedCost, setEstimatedCost] =
    useState(
      order.estimatedCost === null
        ? ''
        : String(order.estimatedCost)
    );

  const [costError, setCostError] = useState('');

  const [successMessage, setSuccessMessage] =
    useState('');

  const hasChanges =
    technician !== (order.technician ?? '') ||
    diagnosis !== order.diagnosis ||
    estimatedCost !== (
      order.estimatedCost === null
        ? ''
        : String(order.estimatedCost)
    );

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setCostError('');
    setSuccessMessage('');

    const normalizedCost = estimatedCost.trim();

    const parsedCost =
      normalizedCost === ''
        ? null
        : Number(normalizedCost);

    if (
      parsedCost !== null &&
      (
        !Number.isFinite(parsedCost) ||
        parsedCost < 0
      )
    ) {
      setCostError(
        'Ingresa un presupuesto válido mayor o igual a cero.'
      );

      return;
    }

    if (
      normalizedCost !== '' &&
      !/^\d+(\.\d{1,2})?$/.test(normalizedCost)
    ) {
      setCostError(
        'Ingresa un importe con máximo dos decimales.'
      );

      return;
    }

    const cleanTechnician = technician.trim();
    const cleanDiagnosis = diagnosis.trim();

    updateOrder(order.id, {
      technician: cleanTechnician || null,
      diagnosis: cleanDiagnosis,
      estimatedCost: parsedCost,
    });

    setTechnician(cleanTechnician);
    setDiagnosis(cleanDiagnosis);

    setEstimatedCost(
      parsedCost === null
        ? ''
        : String(parsedCost)
    );

    setSuccessMessage(
      'Los cambios se guardaron correctamente.'
    );
  }

  function handleReset() {
    setTechnician(order.technician ?? '');

    setDiagnosis(order.diagnosis);

    setEstimatedCost(
      order.estimatedCost === null
        ? ''
        : String(order.estimatedCost)
    );

    setCostError('');
    setSuccessMessage('');
  }

  return (
    <>
      <Link
        to="/orders"
        className="order-back-link"
      >
        <ArrowLeft size={17} />
        Volver a órdenes
      </Link>

      <PageHeader
        title={`Orden ${order.folio}`}
        description="Consulta y administra los detalles de la reparación."
        action={
          <Link to={`/tracking?order=${encodeURIComponent(order.id)}`} className="primary-button">
            Ver seguimiento
          </Link>
        }
      />

      {/* Resumen de la orden */}

      <section className="order-summary">
        <div className="detail-item">
          <span>Folio de reparación</span>

          <strong className="detail-folio">
            {order.folio}
          </strong>
        </div>

        <div className="detail-item">
          <span>Estado actual</span>

          <StatusBadge status={order.status} />
        </div>

        <div className="detail-item">
          <span>Fecha de ingreso</span>

          <strong>
            {formatDateTime(order.createdAt)}
          </strong>
        </div>

        <div className="detail-item">
          <span>Última actualización</span>

          <strong>
            {formatDateTime(order.updatedAt)}
          </strong>
        </div>
      </section>

      <div className="order-detail-grid">
        {/* Información del cliente */}

        <section className="form-section">
          <div className="form-section-header">
            <div className="form-section-icon">
              <UserRound size={22} />
            </div>

            <div>
              <h2>Información del cliente</h2>
              <p>Datos de contacto del propietario.</p>
            </div>
          </div>

          <div className="detail-fields">
            <div className="detail-item">
              <span>Nombre completo</span>

              <strong>
                {order.customer.name}
              </strong>
            </div>

            <div className="detail-item">
              <span>Teléfono</span>

              <strong>
                {order.customer.phone}
              </strong>
            </div>

            <div className="detail-item">
              <span>Correo electrónico</span>

              <strong>
                {order.customer.email ||
                  'No registrado'}
              </strong>
            </div>
          </div>
        </section>

        {/* Información del dispositivo */}

        <section className="form-section">
          <div className="form-section-header">
            <div className="form-section-icon">
              <Smartphone size={22} />
            </div>

            <div>
              <h2>Información del dispositivo</h2>
              <p>Características del equipo recibido.</p>
            </div>
          </div>

          <div className="detail-fields">
            <div className="detail-item">
              <span>Dispositivo</span>

              <strong>
                {order.device.brand}{' '}
                {order.device.model}
              </strong>
            </div>

            <div className="detail-item">
              <span>IMEI</span>

              <strong>
                {order.device.imei ||
                  'No registrado'}
              </strong>
            </div>

            <div className="detail-item">
              <span>Falla reportada</span>

              <strong>
                {order.device.reportedIssue}
              </strong>
            </div>

            <div className="detail-item">
              <span>Condición física</span>

              <strong>
                {order.device.physicalCondition}
              </strong>
            </div>
          </div>
        </section>
      </div>

      {/* Información técnica */}

      <form
        className="order-edit-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <section className="form-section">
          <div className="form-section-header">
            <div className="form-section-icon">
              <Wrench size={22} />
            </div>

            <div>
              <h2>Información técnica</h2>

              <p>
                Administra el diagnóstico, presupuesto
                y responsable de la reparación.
              </p>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="technician">
                Técnico asignado
              </label>

              <input
                id="technician"
                type="text"
                placeholder="Nombre del técnico"
                value={technician}
                onChange={(event) => {
                  setTechnician(event.target.value);
                  setSuccessMessage('');
                }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="estimatedCost">
                Presupuesto (MXN)
              </label>

              <div className="cost-input-container">
                <span>$</span>

                <input
                  id="estimatedCost"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={estimatedCost}
                  aria-invalid={!!costError}
                  onChange={(event) => {
                    setEstimatedCost(
                      event.target.value
                    );

                    setCostError('');
                    setSuccessMessage('');
                  }}
                />
              </div>

              {costError && (
                <small className="field-error">
                  {costError}
                </small>
              )}

              <small className="field-hint">
                Deja el campo vacío si todavía no
                existe una cotización.
              </small>
            </div>

            <div className="form-field full-width">
              <label htmlFor="diagnosis">
                Diagnóstico técnico
              </label>

              <textarea
                id="diagnosis"
                rows={5}
                placeholder="Describe las fallas identificadas y las reparaciones necesarias..."
                value={diagnosis}
                onChange={(event) => {
                  setDiagnosis(event.target.value);
                  setSuccessMessage('');
                }}
              />
            </div>
          </div>
        </section>

        {successMessage && (
          <div
            className="order-success-message"
            role="status"
          >
            <CheckCircle2 size={20} />
            <span>{successMessage}</span>
          </div>
        )}

        <div className="form-actions">
          <p>
            {hasChanges
              ? 'Tienes cambios sin guardar.'
              : 'No hay cambios pendientes.'}
          </p>

          <div className="form-action-buttons">
            <button
              type="button"
              className="secondary-button"
              onClick={handleReset}
              disabled={!hasChanges}
            >
              <RotateCcw size={17} />
              Restablecer
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={!hasChanges}
            >
              <Save size={18} />
              Guardar cambios
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();

  const { getOrderById } = useRepairs();

  const order = id
    ? getOrderById(id)
    : undefined;

  if (!order) {
    return (
      <>
        <PageHeader
          title="Orden no encontrada"
          description="No fue posible localizar la reparación solicitada."
        />

        <section className="order-not-found">
          <div className="orders-empty-icon">
            <FileSearch size={32} />
          </div>

          <h2>Esta orden no está disponible</h2>

          <p>
            Es posible que el identificador sea
            incorrecto o que la orden ya no exista.
          </p>

          <Link
            to="/orders"
            className="primary-button"
          >
            <ArrowLeft size={18} />
            Volver a órdenes
          </Link>
        </section>
      </>
    );
  }

  return (
    <OrderDetailContent
      key={order.id}
      order={order}
    />
  );
}

export default OrderDetailPage;