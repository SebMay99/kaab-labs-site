import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  HomeIcon, InboxIcon, UsersIcon, FilterIcon, ListChecksIcon, CalendarDaysIcon, PackageIcon, BookOpenIcon,
  ReceiptIcon, SettingsIcon, SearchIcon, MenuIcon, ChevronsUpDownIcon, ArrowUpRightIcon, type LucideIcon,
} from 'lucide-react'
import { KaabLogo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

type Item = { to: string; label: string; icon: LucideIcon; count?: string }
export const NAV: [string, Item[]][] = [
  ['Operación', [
    { to: '/resumen', label: 'Resumen', icon: HomeIcon },
    { to: '/bandeja', label: 'Bandeja en vivo', icon: InboxIcon, count: '2' },
    { to: '/clientes', label: 'Clientes', icon: UsersIcon },
    { to: '/embudo', label: 'Embudo', icon: FilterIcon },
    { to: '/pendientes', label: 'Pendientes', icon: ListChecksIcon, count: '5' },
    { to: '/agenda', label: 'Agenda', icon: CalendarDaysIcon },
  ]],
  ['Tu negocio', [
    { to: '/catalogo', label: 'Catálogo', icon: PackageIcon },
    { to: '/informacion', label: 'Información', icon: BookOpenIcon },
  ]],
  ['Cuenta', [
    { to: '/factura', label: 'Mi factura', icon: ReceiptIcon },
    { to: '/configuracion', label: 'Configuración', icon: SettingsIcon },
  ]],
]
const TITLES: Record<string, string> = Object.fromEntries(NAV.flatMap(([, items]) => items.map((i) => [i.to, i.label])))
TITLES['/cliente'] = 'Mariana Ortega'

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  return (
    <div className="flex h-full flex-col gap-4 p-3">
      <div className="flex items-center justify-between px-2 pt-1">
        <a href="../" aria-label="Kaab Labs, ir a la página" className="text-sidebar-foreground"><KaabLogo /></a>
      </div>
      <button type="button" className="flex items-center gap-3 rounded-lg border bg-background/60 p-2 text-left transition-colors hover:bg-sidebar-accent">
        <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground">FL</span>
        <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">Ferretería Luna</span><span className="block truncate text-xs text-muted-foreground">Plan base · CDMX</span></span>
        <ChevronsUpDownIcon className="size-4 text-muted-foreground" />
      </button>
      <button type="button" className="flex h-9 items-center gap-2 rounded-md border bg-background/60 px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <SearchIcon className="size-4" />Buscar<kbd className="num ml-auto rounded border bg-muted px-1.5 text-[10px]">⌘K</kbd>
      </button>
      <nav className="-mx-1 flex-1 overflow-y-auto px-1" aria-label="Secciones">
        {NAV.map(([group, items]) => (
          <div key={group} className="mb-4">
            <div className="px-2 pb-1.5 text-xs font-medium text-muted-foreground/80">{group}</div>
            <ul className="grid gap-0.5">
              {items.map((it) => {
                const active = pathname === it.to || (it.to === '/clientes' && pathname === '/cliente')
                return (
                  <li key={it.to}>
                    <NavLink to={it.to} onClick={onNavigate} aria-current={active ? 'page' : undefined}
                      className={cn('group flex h-8 items-center gap-2.5 rounded-md px-2 text-sm transition-colors',
                        active ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground shadow-xs ring-1 ring-sidebar-border' : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground')}>
                      <it.icon className={cn('size-4', active && 'text-brand-text')} />
                      <span className="flex-1">{it.label}</span>
                      {it.count && <span className="num grid h-5 min-w-5 place-items-center rounded-full bg-primary/15 px-1.5 text-[11px] font-semibold text-brand-text">{it.count}</span>}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="grid gap-3 rounded-lg border bg-background/60 p-3">
        <div className="flex items-baseline justify-between text-xs"><span className="text-muted-foreground">Conversaciones del mes</span><span className="num font-semibold">225 / 400</span></div>
        <Progress value={56} />
        <div className="flex items-center justify-between text-xs text-muted-foreground">Modo de color<ThemeToggle /></div>
      </div>
    </div>
  )
}

export function Shell() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const title = TITLES[pathname] ?? 'Resumen'
  return (
    <div className="flex min-h-svh bg-sidebar">
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 lg:block" aria-label="Menú"><Sidebar /></aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent aria-describedby={undefined}><SheetTitle className="sr-only">Menú</SheetTitle><Sidebar onNavigate={() => setOpen(false)} /></SheetContent>
      </Sheet>
      <div className="flex min-w-0 flex-1 flex-col lg:py-2 lg:pr-2">
        <div className="flex min-h-full flex-1 flex-col bg-background lg:rounded-xl lg:border lg:shadow-sm">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur-xl lg:rounded-t-xl lg:px-6">
            <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Abrir menú"><MenuIcon /></Button>
            <nav aria-label="Ruta" className="flex min-w-0 items-center gap-2 text-sm">
              <Link to={pathname === '/cliente' ? '/clientes' : '/resumen'} className="hidden truncate text-muted-foreground hover:text-foreground sm:block">{pathname === '/cliente' ? 'Clientes' : 'Ferretería Luna'}</Link>
              <span className="hidden text-muted-foreground/50 sm:block">/</span>
              <span className="truncate font-medium">{title}</span>
            </nav>
            <span className="ml-auto hidden rounded-full border border-dashed px-2.5 py-0.5 text-xs text-muted-foreground md:inline">Demo con datos de ejemplo · borrador privado</span>
            <Button variant="ghost" size="sm" className="ml-auto md:ml-2" asChild><a href="../">Ver la página<ArrowUpRightIcon /></a></Button>
          </header>
          <main id="main" className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"><Outlet /></main>
        </div>
      </div>
    </div>
  )
}
