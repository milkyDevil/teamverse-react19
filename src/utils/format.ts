export function formatTime(date = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

export function truncateText(value: string, length = 18) {
  return value.length > length ? `${value.slice(0, length - 1)}…` : value
}
