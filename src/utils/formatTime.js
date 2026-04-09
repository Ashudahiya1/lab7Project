export function formatTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function formatGroupLabel(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0 && date.getDate() === now.getDate()) {
    return 'TODAY';
  } else if (diffDays === 1 || (diffDays === 0 && date.getDate() !== now.getDate())) {
    return 'YESTERDAY';
  } else if (diffDays < 7) {
    return 'THIS WEEK';
  } else {
    // DD MMM YYYY format
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options).toUpperCase();
  }
}
