export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric', month: 'short', day: 'numeric',
    });
  } catch {
    return dateStr;
  }
};

export const formatTime = (timeStr) => {
  if (!timeStr) return '—';
  try {
    const [h, m] = timeStr.split(':');
    const date = new Date();
    date.setHours(parseInt(h), parseInt(m));
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return timeStr;
  }
};

export const getStatusBadge = (status) => {
  const map = {
    PENDING: 'badge-pending',
    CONFIRMED: 'badge-confirmed',
    COMPLETED: 'badge-completed',
    CANCELLED: 'badge-cancelled',
  };
  return map[status] || 'badge-pending';
};

export const getErrorMessage = (error) => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    'An unexpected error occurred.'
  );
};

export const SERVICE_TYPES = [
  'Grooming',
  'Vaccination',
  'Check-up',
  'Dental Cleaning',
  'Surgery',
  'Boarding',
  'Training',
  'Emergency Care',
];

export const GENDERS = ['Male', 'Female'];

export const getPetEmoji = (breed = '') => {
  const b = breed.toLowerCase();
  if (b.includes('cat') || b.includes('persian') || b.includes('siamese') || b.includes('tabby')) return '🐱';
  if (b.includes('bird') || b.includes('parrot') || b.includes('canary')) return '🐦';
  if (b.includes('rabbit') || b.includes('bunny')) return '🐰';
  if (b.includes('fish') || b.includes('goldfish')) return '🐟';
  if (b.includes('turtle') || b.includes('tortoise')) return '🐢';
  if (b.includes('hamster') || b.includes('guinea')) return '🐹';
  return '🐕';
};
