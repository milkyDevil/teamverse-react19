interface NotificationBadgeProps {
  count?: number
  className?: string
}

export function NotificationBadge({ count = 0, className = '' }: NotificationBadgeProps) {
  if (count <= 0) return null
  return (
    <span
      className={`teamverse-badge inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-rose-600 px-2 py-0.5 text-xs font-semibold text-white ${className}`}
      data-animated="true"
    >
      {count}
    </span>
  )
}
