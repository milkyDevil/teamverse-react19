interface AvatarProps {
  alt: string
  size?: 'sm' | 'md' | 'lg'
  status?: 'online' | 'busy' | 'away'
}

const sizeMap = {
  sm: 'w-9 h-9 text-sm',
  md: 'w-12 h-12 text-base',
  lg: 'w-16 h-16 text-2xl',
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export function Avatar({ alt, size = 'md', status }: AvatarProps) {
  const initials = getInitials(alt)

  return (
    <div className={`relative inline-flex items-center justify-center overflow-hidden rounded-full bg-slate-700 text-white ${sizeMap[size]}`}>
      <span className="flex h-full w-full items-center justify-center font-semibold tracking-wide">
        {initials}
      </span>
      {status ? (
        <span
          className={`absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full border-2 border-slate-950 ${
            status === 'online'
              ? 'bg-emerald-500'
              : status === 'busy'
              ? 'bg-rose-500'
              : 'bg-amber-400'
          }`}
        />
      ) : null}
    </div>
  )
}
