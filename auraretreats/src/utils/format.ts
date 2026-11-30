export const formatDate = (isoDate: string | null | undefined) => {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const formatCurrency = (amount: number) => {
  return `¥${amount.toLocaleString('en-US')}`;
};

export const getDaysAhead = (count: number) => {
  const today = new Date();
  return Array.from({ length: count }).map((_, index) => {
    const next = new Date(today);
    next.setDate(today.getDate() + index + 1);
    return next;
  });
};
