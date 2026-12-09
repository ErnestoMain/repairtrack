import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import RepairTimeline from '../components/RepairTimeline';
import StatusBadge from '../components/StatusBadge';
import { useRepairs } from '../hooks/useRepairs';
import type { RepairOrder } from '../types/repair';
import { getAllowedStatuses, repairStatusConfig } from '../utils/repairStatus';
import '../styles/tracking.css';

function TrackingOrder({ order }: { order: RepairOrder }) {
  const { updateOrderStatus } = useRepairs();
  const [nextStatus, setNextStatus] = useState('');
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const allowed = getAllowedStatuses(order.status);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const status = allowed.find((option) => option === nextStatus);
    if (!status || !updateOrderStatus(order.id, { status, notes })) {
      setMessage('');
      setError('Selecciona una transición disponible para esta orden.');
      return;
    }

    setNextStatus('');
    setNotes('');
    setError('');
    setMessage('Estado actualizado.');
  }

  return (
    <div className="tracking-grid">
      <section className="form-section tracking-panel">
        <h2>Orden {order.folio}</h2>
        <p>{order.device.brand} {order.device.model}</p>
        <div><StatusBadge status={order.status} /></div>
        {allowed.length > 0 ? (
          <form className="tracking-panel" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="next-status">Nuevo estado</label>
              <select id="next-status" required value={nextStatus} onChange={(event) => {
                setNextStatus(event.target.value);
                setMessage('');
                setError('');
              }}>
                <option value="">Selecciona un estado</option>
                {allowed.map((status) => (
                  <option key={status} value={status}>{repairStatusConfig[status].label}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="tracking-notes">Observaciones internas <small>(opcional)</small></label>
              <textarea id="tracking-notes" value={notes} maxLength={1000}
                onChange={(event) => setNotes(event.target.value)} />
            </div>
            <div><button className="primary-button" type="submit">Actualizar estado</button></div>
          </form>
        ) : <p>El equipo ya fue entregado.</p>}
        {error && <p className="field-error" role="alert">{error}</p>}
        {message && <p role="status">{message}</p>}
        <Link className="text-link" to={`/orders/${order.id}`}>Ver detalle de la orden</Link>
      </section>
      <section className="form-section tracking-panel">
        <h2>Historial de movimientos</h2>
        <RepairTimeline history={order.history} />
      </section>
    </div>
  );
}

function TrackingPage() {
  const { orders, getOrderById } = useRepairs();
  const [params, setParams] = useSearchParams();
  const orderId = params.get('order') ?? '';
  const order = getOrderById(orderId);

  return (
    <div className="tracking-panel">
      <PageHeader title="Seguimiento de reparaciones"
        description="Consulta el historial y actualiza el estado de una orden." />
      <section className="form-section">
        <div className="form-field">
          <label htmlFor="tracking-order">Orden de reparación</label>
          <select id="tracking-order" value={order?.id ?? ''} onChange={(event) => {
            const id = event.target.value;
            setParams(id ? { order: id } : {});
          }} disabled={!orders.length}>
            <option value="">Selecciona una orden</option>
            {[...orders].reverse().map((item) => (
              <option value={item.id} key={item.id}>{item.folio} · {item.device.brand} {item.device.model}</option>
            ))}
          </select>
        </div>
      </section>
      {order && <TrackingOrder key={order.id} order={order} />}
      {orderId && !order && <p role="status">La orden seleccionada no está disponible.</p>}
      {!orders.length && <p>Todavía no hay órdenes registradas.</p>}
    </div>
  );
}

export default TrackingPage;
