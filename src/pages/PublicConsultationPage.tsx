import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import RepairTimeline from '../components/RepairTimeline';
import StatusBadge from '../components/StatusBadge';
import { useRepairs } from '../hooks/useRepairs';
import { findPublicRepair } from '../utils/publicRepair';
import '../styles/tracking.css';

function PublicConsultationPage() {
  const { orders } = useRepairs();
  const [folio, setFolio] = useState('');
  const [submittedFolio, setSubmittedFolio] = useState('');
  const [error, setError] = useState('');
  const result = submittedFolio ? findPublicRepair(orders, submittedFolio) : undefined;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = folio.trim().toUpperCase();
    if (!/^RT-\d{4,}$/.test(normalized)) {
      setError('Escribe un folio válido, por ejemplo RT-0001.');
      setSubmittedFolio('');
      return;
    }

    setError('');
    setSubmittedFolio(normalized);
  }

  return (
    <main className="public-consultation tracking-panel">
      <Link className="text-link" to="/login">RepairTrack · Acceso al taller</Link>
      <header className="tracking-panel">
        <h1>Consulta tu reparación</h1>
        <p>Ingresa el folio que recibiste al dejar tu equipo.</p>
      </header>
      <form className="form-section tracking-panel" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="public-folio">Folio</label>
          <input id="public-folio" placeholder="RT-0001" autoComplete="off" autoCapitalize="characters"
            value={folio} aria-invalid={Boolean(error)} aria-describedby={error ? 'folio-error' : undefined}
            onChange={(event) => {
              setFolio(event.target.value);
              setSubmittedFolio('');
              setError('');
            }} />
        </div>
        {error && <p id="folio-error" className="field-error" role="alert">{error}</p>}
        <div><button type="submit" className="primary-button">Consultar folio</button></div>
      </form>
      <div aria-live="polite">
        {submittedFolio && !result && <p>No encontramos una reparación con ese folio.</p>}
        {result && (
          <section className="form-section tracking-panel">
            <h2>Reparación {result.folio}</h2>
            <div><StatusBadge status={result.status} /></div>
            <h3>Historial de estado</h3>
            <RepairTimeline history={result.history} />
          </section>
        )}
      </div>
    </main>
  );
}

export default PublicConsultationPage;
