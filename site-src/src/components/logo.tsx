import { cn } from '@/lib/utils'

/** Kaab Labs bee. Dark parts follow currentColor, so the mark adapts to light and dark themes. */
export function KaabMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={cn('size-7', className)}>
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
        <path d="M55 25 L45 13" />
        <path d="M65 25 L75 13" />
        <path d="M58 48 C44 36 14 34 12 50 C10 66 42 62 58 48 Z" />
        <path d="M62 48 C76 36 106 34 108 50 C110 66 78 62 62 48 Z" />
      </g>
      <circle cx="44" cy="11" r="4" fill="currentColor" />
      <circle cx="76" cy="11" r="4" fill="currentColor" />
      <path d="M48 36 A12 12 0 0 1 72 36 Q72 39 69 40 L51 40 Q48 39 48 36 Z" fill="currentColor" />
      <path d="M60 45 L71 57 L49 57 Z" fill="#F5B83D" />
      <clipPath id="kaab-body"><rect x="41" y="60" width="38" height="36" rx="11" /></clipPath>
      <g clipPath="url(#kaab-body)">
        <rect x="41" y="60" width="38" height="5" fill="currentColor" />
        <rect x="41" y="68" width="38" height="5" fill="#F5B83D" />
        <rect x="41" y="76" width="38" height="5" fill="currentColor" />
        <rect x="41" y="84" width="38" height="5" fill="#F5B83D" />
        <rect x="41" y="91" width="38" height="5" fill="currentColor" />
      </g>
      <path d="M49 100 L71 100 L60 113 Z" fill="currentColor" />
    </svg>
  )
}

export function KaabLogo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <KaabMark className="size-8" />
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-bold tracking-tight">Kaab</span>
        {!compact && <span className="mt-0.5 text-[9.5px] font-normal tracking-[0.42em] text-muted-foreground">LABS</span>}
      </span>
    </span>
  )
}
