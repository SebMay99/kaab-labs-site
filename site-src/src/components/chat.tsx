import { cn } from '@/lib/utils'

/** c = customer, b = assistant, o = a person from the business, s = system note. */
export type Msg = { from: 'c' | 'b' | 'o' | 's'; text: string; time?: string; slots?: string[]; who?: string; card?: { title: string; lines: string[] } }

/** WhatsApp, Instagram or Messenger style conversation. botRight=true is the business view. */
export function Chat({ msgs, ig = false, ms = false, name, sub, initials, botRight = true, typing = false, className, fill = false, labels = false }: {
  msgs: Msg[]; ig?: boolean; ms?: boolean; name?: string; sub?: string; initials?: string; botRight?: boolean; typing?: boolean; className?: string; fill?: boolean; labels?: boolean
}) {
  const round = ig || ms
  return (
    <div className={cn('flex h-full flex-col', round ? 'bg-white dark:bg-black' : 'bg-[#efeae2] dark:bg-[#0b141a]', className)}>
      {name && (
        <div className={cn('flex items-center gap-2.5 border-b px-3.5 py-2.5', round ? 'bg-white dark:bg-black' : 'bg-[#f0f2f5] dark:bg-[#1f2c34]')}>
          <span className="grid size-8 place-items-center rounded-full bg-primary/20 text-xs font-semibold text-brand-text">{initials}</span>
          <div className="min-w-0"><div className="truncate text-sm font-semibold">{name}</div><div className="truncate text-xs text-muted-foreground">{sub}</div></div>
        </div>
      )}
      <div className={cn('flex flex-1 flex-col gap-1.5 overflow-hidden p-3', fill ? 'justify-start overflow-y-auto' : 'justify-end')} aria-live="polite">
        {msgs.map((m, i) => {
          if (m.from === 's') return (
            <div key={i} className={cn('my-1 max-w-[90%] animate-rise self-center rounded-md px-2.5 py-1 text-center text-[11.5px] leading-snug shadow-xs', round ? 'bg-[#efefef] text-black/70 dark:bg-[#262626] dark:text-white/70' : 'bg-[#ffeecd] text-[#54656f] dark:bg-[#182229] dark:text-[#ffd279]')}>{m.text}</div>
          )
          const mine = (m.from !== 'c') === botRight
          return (
            <div key={i} className={cn('max-w-[82%] animate-rise px-2.5 pt-1.5 pb-1 text-[13.5px] leading-snug whitespace-pre-line shadow-xs',
              mine ? 'self-end' : 'self-start',
              round ? 'rounded-2xl px-3 py-2' : 'rounded-lg',
              round ? (mine ? (ms ? 'bg-[#0866ff] text-white' : 'bg-[#3797f0] text-white') : 'bg-[#efefef] text-black dark:bg-[#262626] dark:text-white')
                 : (mine ? 'bg-[#d9fdd3] text-[#111b21] dark:bg-[#005c4b] dark:text-[#e9edef]' : 'bg-white text-[#111b21] dark:bg-[#1f2c34] dark:text-[#e9edef]'))}>
              {m.from === 'b' && (botRight || labels) && <span className={cn('mb-0.5 block text-[11px] font-semibold', round && mine ? 'text-white/85' : 'text-brand-text')}>Asistente</span>}
              {m.from === 'o' && <span className={cn('mb-0.5 block text-[11px] font-semibold', round && mine ? 'text-white/85' : 'text-info')}>{m.who ?? 'Dueño'}</span>}
              {m.text}
              {m.card && (
                <span className={cn('mt-1.5 mb-1 block overflow-hidden rounded-md border', round ? 'border-black/10 dark:border-white/15' : 'border-black/10 dark:border-white/10')}>
                  <span className="block h-16 bg-[linear-gradient(135deg,#f5b83d_0%,#d98e2b_45%,#6b8f71_100%)] opacity-90" aria-hidden="true" />
                  <span className="block px-2 py-1.5"><span className="block text-[12.5px] font-semibold">{m.card.title}</span>{m.card.lines.map((l) => <span key={l} className="num block text-[11.5px] opacity-75">{l}</span>)}</span>
                </span>
              )}
              {m.slots && (
                <span className="mt-1.5 flex flex-wrap gap-1.5">
                  {m.slots.map((s) => <span key={s} className={cn('num rounded-md border px-2 text-xs font-semibold', round ? 'border-[#3797f0] text-[#1f6fc4] dark:text-[#8fc3ff]' : 'border-[#0b7a6e] text-[#0b6b60] dark:border-[#53bdeb] dark:text-[#53bdeb]')}>{s}</span>)}
                </span>
              )}
              <span className={cn('num mt-0.5 block text-right text-[10.5px]', round && mine ? 'text-white/75' : 'opacity-55')}>{m.time}</span>
            </div>
          )
        })}
        {typing && (
          <div className={cn('flex gap-1 self-start px-3 py-3', round ? 'rounded-2xl bg-[#efefef] dark:bg-[#262626]' : 'rounded-lg bg-white dark:bg-[#1f2c34]')}>
            {[0, 1, 2].map((i) => <i key={i} className="size-1.5 animate-blink rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 0.15}s` }} />)}
          </div>
        )}
      </div>
      <div className="px-2.5 pt-1 pb-3">
        <div className={cn('rounded-full px-3.5 py-2 text-[13px] text-muted-foreground', round ? 'border' : 'bg-white dark:bg-[#1f2c34]')}>Mensaje</div>
      </div>
    </div>
  )
}
