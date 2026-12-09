export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString(
    'es-MX',
    {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }
  );
}

export function formatDateTime(date: string): string {
  return new Date(date).toLocaleString(
    'es-MX',
    {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }
  );
}

export function formatCurrency(
  amount: number | null
): string {
  if (amount === null) {
    return 'Sin cotizar';
  }

  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(amount);
}