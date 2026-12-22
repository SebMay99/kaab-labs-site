import { Card, CardContent, CardHeader, CardTitle, CardAction, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function Page({ title, desc, actions, children }: { title: React.ReactNode; desc?: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{title}</h1>
          {desc && <p className="text-[15px] text-muted-foreground">{desc}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  )
}

export function Panel({ title, desc, action, children, className, flush = false }: { title: React.ReactNode; desc?: string; action?: React.ReactNode; children: React.ReactNode; className?: string; flush?: boolean }) {
  return (
    <Card className={cn('min-w-0 gap-0 py-0', className)}>
      <CardHeader className="border-b px-5 py-4 [.border-b]:pb-4">
        <CardTitle className="flex items-center gap-2 text-[15px]">{title}</CardTitle>
        {desc && <CardDescription className="text-[13px]">{desc}</CardDescription>}
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent className={flush ? 'px-0' : 'p-5'}>{children}</CardContent>
    </Card>
  )
}

export function Kpi({ label, value, foot, className }: { label: string; value: React.ReactNode; foot?: React.ReactNode; className?: string }) {
  return (
    <Card className={cn('gap-2 px-5 py-5', className)}>
      <span className="text-[13px] text-muted-foreground">{label}</span>
      <span className="num text-[28px] leading-none font-semibold tracking-tight">{value}</span>
      {foot && <div className="text-xs text-muted-foreground">{foot}</div>}
    </Card>
  )
}

/** Status pill with a dot. tone maps to badge variants. */
export function Status({ tone = 'outline', children, dot = true }: { tone?: 'brand' | 'success' | 'info' | 'destructive' | 'outline' | 'secondary'; children: React.ReactNode; dot?: boolean }) {
  return <Badge variant={tone} className="rounded-full">{dot && <span className="size-1.5 rounded-full bg-current" />}{children}</Badge>
}

export function Initials({ name, className }: { name: string; className?: string }) {
  const ini = name.replace('@', '').split(/[\s.]+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
  return <span className={cn('grid size-8 shrink-0 place-items-center rounded-full border bg-muted text-xs font-semibold', className)}>{ini}</span>
}

export const TBD = ({ children }: { children: React.ReactNode }) => <span className="rounded border border-dashed border-primary/50 px-1 text-brand-text">{children}</span>

export function Row({ children, className }: { children: React.ReactNode; className?: string }) {
  return <li className={cn('flex items-center gap-3 px-5 py-3.5', className)}>{children}</li>
}
export function Lines({ children }: { children: React.ReactNode }) {
  return <ul className="divide-y">{children}</ul>
}
export function Text({ title, sub }: { title: React.ReactNode; sub?: React.ReactNode }) {
  return <div className="min-w-0 flex-1"><div className="text-sm font-medium">{title}</div>{sub && <div className="text-[13px] text-muted-foreground">{sub}</div>}</div>
}
