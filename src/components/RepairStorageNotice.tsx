import { useRepairs } from '../hooks/useRepairs';

function RepairStorageNotice() {
  const { storageWarning } = useRepairs();
  if (!storageWarning) return null;

  return (
    <p className="repair-storage-notice" role="alert">
      El navegador no pudo guardar los cambios. Se perderán al recargar.
    </p>
  );
}

export default RepairStorageNotice;
