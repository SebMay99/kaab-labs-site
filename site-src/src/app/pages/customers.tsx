import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DownloadIcon, PlusIcon, SearchIcon, CheckIcon, MegaphoneIcon, FilterIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Chat } from '@/components/chat'
import { cn } from '@/lib/utils'
import { Page, Panel, Status, Initials, Lines, Row, Text, TBD } from '../kit'
import { CLIENTS, CONVOS, IG_MARIANA } from '../data'

export function Clientes() {
  const [f, setF] = useState('todos')
  const rows = CLIENTS.filter((c) => f === 'todos' || (f === 'nuevos' && c.stage === 'Nuevo') || (f === 'cotizados' && c.stage === 'Cotizado') || (f === 'mayoreo' && c.tag === 'mayoreo'))
  return (
    <Page title="Clientes" desc="Cada persona que escribe queda aquí sola, con su canal, su etapa y lo que ha cotizado. El asistente la mueve de etapa cuando cotiza o agenda."
      actions={<><Button variant="outline"><DownloadIcon />Exportar a Excel</Button><Button><PlusIcon />Nuevo cliente</Button></>}>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-80">
          <SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input aria-label="Buscar cliente" placeholder="Buscar por nombre, teléfono o etiqueta" className="pl-8" />
        </div>
        <ToggleGroup type="single" value={f} onValueChange={(v) => v && setF(v)}>
          {([['todos', 'Todos', 116], ['nuevos', 'Nuevos', 48], ['cotizados', 'Cotizados', 19], ['mayoreo', 'Mayoreo', 12]] as const).map(([v, l, n]) => (
            <ToggleGroupItem key={v} value={v}>{l}<span className="num text-xs text-muted-foreground">{n}</span></ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <Card className="gap-0 overflow-hidden py-0">
        <Table>
          <TableHeader className="bg-muted/40"><TableRow><TableHead className="w-10 pl-5"><Checkbox aria-label="Seleccionar todos" /></TableHead><TableHead>Cliente</TableHead><TableHead>Canal</TableHead><TableHead>Etapa</TableHead><TableHead>Último mensaje</TableHead><TableHead className="text-right">Cotizado</TableHead><TableHead>Etiqueta</TableHead></TableRow></TableHeader>
          <TableBody>
            {rows.map((c) => (
              <TableRow key={c.name}>
                <TableCell className="pl-5"><Checkbox aria-label={`Seleccionar ${c.name}`} /></TableCell>
                <TableCell><div className="flex items-center gap-2.5"><Initials name={c.name} /><Link to="/cliente" className="font-medium hover:underline">{c.name}</Link></div></TableCell>
                <TableCell className="text-muted-foreground">{c.channel}</TableCell>
                <TableCell><Status tone={c.tone}>{c.stage}</Status></TableCell>
                <TableCell className="text-muted-foreground">{c.last}</TableCell>
                <TableCell className="num text-right">{c.value}</TableCell>
                <TableCell>{c.tag && <Badge variant="outline">{c.tag}</Badge>}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3 text-[13px] text-muted-foreground">
          <span>{rows.length} de 116 clientes · datos de ejemplo</span>
          <div className="flex gap-2"><Button variant="outline" size="sm"><ChevronLeftIcon />Anterior</Button><Button variant="outline" size="sm">Siguiente<ChevronRightIcon /></Button></div>
        </div>
      </Card>
    </Page>
  )
}

const STAGES = ['Nuevo', 'Interesado', 'Cotizado', 'Agendado', 'Cliente']

export function Cliente() {
  return (
    <Page title={<span className="flex items-center gap-4"><span className="grid size-12 place-items-center rounded-full bg-primary text-base font-bold text-primary-foreground">MO</span>Mariana Ortega</span>}
      desc="+52 55 1234 5678 · WhatsApp e Instagram · cliente desde el 2 dic"
      actions={<><Button variant="outline"><PlusIcon />Nuevo pendiente</Button><Button asChild><Link to="/bandeja">Tomar el chat</Link></Button></>}>
      <Card className="gap-4 px-5 py-5">
        <div className="flex flex-wrap justify-between gap-2 text-[13px]"><span className="font-medium">Etapa</span><span className="text-muted-foreground">El asistente la movió a Cotizado hoy a las 11:42</span></div>
        <ol className="grid grid-cols-5 gap-1.5">
          {STAGES.map((s, i) => (
            <li key={s} className="grid gap-2">
              <span className={cn('h-1.5 rounded-full', i < 2 ? 'bg-primary/50' : i === 2 ? 'bg-primary' : 'bg-muted')} />
              <span className={cn('flex items-center gap-1 truncate text-xs sm:text-[13px]', i === 2 ? 'font-semibold' : 'text-muted-foreground')}>{i < 2 && <CheckIcon className="hidden size-3.5 sm:block" />}{s}</span>
            </li>
          ))}
        </ol>
      </Card>
      <div className="grid gap-4 xl:grid-cols-[400px_1fr]">
        <Card className="gap-4 px-5 py-5">
          <Tabs defaultValue="wa" className="gap-4">
            <div className="flex items-center justify-between gap-3"><h2 className="text-[15px] font-semibold">Conversación</h2>
              <TabsList><TabsTrigger value="wa">WhatsApp</TabsTrigger><TabsTrigger value="ig">Instagram</TabsTrigger></TabsList></div>
            <TabsContent value="wa"><div className="mx-auto h-[440px] max-w-[340px] overflow-hidden rounded-[28px] border-[6px] border-foreground/90 shadow-xl"><Chat msgs={CONVOS.mo} name="Ferretería Luna" sub="Cuenta de empresa" initials="FL" botRight={false} fill /></div></TabsContent>
            <TabsContent value="ig"><div className="mx-auto h-[440px] max-w-[340px] overflow-hidden rounded-[28px] border-[6px] border-foreground/90 shadow-xl"><Chat msgs={IG_MARIANA} ig name="ferreterialuna" sub="Instagram" initials="FL" botRight={false} fill /></div></TabsContent>
          </Tabs>
          <p className="text-center text-xs text-muted-foreground">Así lo ve Mariana. El asistente contestó solo.</p>
        </Card>
        <div className="grid content-start gap-4">
          <Panel title="Pendientes" action={<Button variant="ghost" size="sm"><PlusIcon />Agregar</Button>} flush>
            <Lines>
              <Row><Checkbox id="p1" /><Label htmlFor="p1" className="block flex-1 font-normal"><Text title="Confirmar precio de mayoreo para 40 bultos" sub={<><span className="text-brand-text">Hoy, 17:00</span> · lo pidió en el chat</>} /></Label></Row>
              <Row><Checkbox id="p2" /><Label htmlFor="p2" className="block flex-1 font-normal"><Text title="Llamar si no confirma la entrega" sub="Jueves 23 dic" /></Label></Row>
            </Lines>
          </Panel>
          <Panel title="Historial" desc="Todo lo que ha pasado con ella">
            <ol className="relative grid gap-5 border-l pl-5">
              {[['Cotización enviada', '$4,872.00', 'Hoy 11:42 · Asistente · 12 bultos de cemento, 4 varillas 3/8", IVA incluido'], ['Etiqueta agregada: mayoreo', '', 'Hoy 11:40 · Asistente'], ['Escribió por Instagram', '', '18 dic · Preguntó si hacen entregas en Coyoacán'], ['Primer mensaje por WhatsApp', '', '2 dic · Llegó por un anuncio en Facebook']].map(([t, v, s], i) => (
                <li key={t} className="relative">
                  <span className={cn('absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2 border-card', i === 0 ? 'bg-primary' : 'bg-muted-foreground/40')} />
                  <div className="flex justify-between gap-3 text-sm font-medium"><span>{t}</span><span className="num">{v}</span></div>
                  <div className="text-[13px] text-muted-foreground">{s}</div>
                </li>
              ))}
            </ol>
          </Panel>
          <Panel title="Datos y etiquetas">
            <div className="grid gap-5">
              <div className="flex flex-wrap gap-1.5"><Badge variant="brand">mayoreo</Badge><Badge variant="outline">obra en Coyoacán</Badge><Badge variant="outline">paga con transferencia</Badge><Button variant="ghost" size="sm" className="h-6 px-2 text-xs"><PlusIcon />Agregar</Button></div>
              <dl className="grid grid-cols-3 gap-3">
                <div><dt className="text-xs text-muted-foreground">Cotizado</dt><dd className="num text-xl font-semibold">$12,340</dd></div>
                <div><dt className="text-xs text-muted-foreground">Compras</dt><dd className="num text-xl font-semibold">2</dd></div>
                <div><dt className="text-xs text-muted-foreground">RFC</dt><dd className="mt-1 text-sm"><TBD>[RFC]</TBD></dd></div>
              </dl>
              <div className="rounded-lg bg-muted/60 p-3 text-[13px]">Nota interna: prefiere que le escriban por la tarde. <span className="text-muted-foreground">Solo la ve el negocio; el asistente nunca la lee.</span></div>
            </div>
          </Panel>
        </div>
      </div>
    </Page>
  )
}

const COLS: { name: string; n: string; deals: { who: string; sub?: string; note?: string; tag?: string }[]; more: string }[] = [
  { name: 'Nuevo', n: '48', deals: [{ who: 'Jorge Medina', sub: 'WhatsApp · hace 12 min' }, { who: '@arq.paulina', sub: 'Instagram · hace 1 h' }, { who: 'Luis Herrera', sub: 'WhatsApp · ayer' }], more: 'y 45 más' },
  { name: 'Interesado', n: '31', deals: [{ who: 'Carmen Ruiz', sub: 'Preguntó por impermeabilizante' }, { who: 'Constructora Alba', tag: 'mayoreo' }], more: 'y 29 más' },
  { name: 'Cotizado', n: '19 · $86,400', deals: [{ who: 'Mariana Ortega', sub: '$4,872.00', note: 'Pendiente hoy 17:00' }, { who: 'Ricardo Pérez', sub: '$12,150.00', note: 'Sin respuesta hace 2 días' }], more: 'y 17 más' },
  { name: 'Agendado', n: '11', deals: [{ who: 'Talleres Vega', sub: 'Entrega mié 22, 10:00' }, { who: 'Sofía Lara', sub: 'Recoge jue 23, 16:30' }], more: 'y 9 más' },
  { name: 'Cliente', n: '7', deals: [{ who: 'Obras Delta', sub: '3 compras · $38,900' }], more: 'y 6 más' },
]
const DOT = ['bg-info', 'bg-muted-foreground', 'bg-primary', 'bg-success', 'bg-success']

export function Embudo() {
  return (
    <Page title="Embudo" desc="Últimos 30 días. Las etapas avanzan solas cuando el asistente cotiza o agenda."
      actions={<><Button variant="outline"><FilterIcon />Filtrar por etiqueta</Button><Button><PlusIcon />Nueva campaña</Button></>}>
      <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <div className="grid min-w-[1060px] grid-cols-5 gap-3">
          {COLS.map((c, ci) => (
            <section key={c.name} aria-label={c.name} className="grid content-start gap-2 rounded-xl border bg-muted/30 p-2.5">
              <div className="flex items-center justify-between px-1.5 py-1 text-sm font-semibold"><span className="flex items-center gap-2"><i className={cn('size-2 rounded-full', DOT[ci])} />{c.name}</span><span className="num text-xs font-normal text-muted-foreground">{c.n}</span></div>
              {c.deals.map((d) => {
                const inner = (
                  <>
                    <div className="flex items-center gap-2"><Initials name={d.who} className="size-6 text-[10px]" /><span className="truncate text-sm font-medium">{d.who}</span></div>
                    {d.sub && <div className="num text-xs text-muted-foreground">{d.sub}</div>}
                    {d.note && <div className="text-xs text-brand-text">{d.note}</div>}
                    {d.tag && <Badge variant="brand">{d.tag}</Badge>}
                  </>
                )
                const cls = 'grid gap-1.5 rounded-lg border bg-card p-3 shadow-xs transition-colors hover:border-primary/50'
                return d.who === 'Mariana Ortega' ? <Link key={d.who} to="/cliente" className={cls}>{inner}</Link> : <div key={d.who} className={cls}>{inner}</div>
              })}
              <span className="px-1.5 py-1 text-xs text-muted-foreground">{c.more}</span>
            </section>
          ))}
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="De una etapa a la siguiente" action={<Badge variant="outline">Cifras de ejemplo</Badge>} flush>
          <Table>
            <TableHeader><TableRow><TableHead className="pl-5">Paso</TableHead><TableHead>Avanzan</TableHead><TableHead className="text-right">%</TableHead><TableHead className="pr-5 text-right">Tiempo típico</TableHead></TableRow></TableHeader>
            <TableBody>
              {([['Nuevo → Interesado', 65, 'el mismo día'], ['Interesado → Cotizado', 61, '4 h'], ['Cotizado → Agendado', 58, '1.5 días'], ['Agendado → Cliente', 64, '3 días']] as const).map(([a, b, c]) => (
                <TableRow key={a}><TableCell className="pl-5">{a}</TableCell><TableCell className="w-[35%] min-w-32"><Progress value={b} className="h-2" /></TableCell><TableCell className="num text-right">{b}%</TableCell><TableCell className="pr-5 text-right text-muted-foreground">{c}</TableCell></TableRow>
              ))}
            </TableBody>
          </Table>
        </Panel>
        <Panel title={<><MegaphoneIcon className="size-4 text-brand-text" />Nueva campaña</>} desc="Solo a contactos con permiso. Se cobra aparte en tu factura.">
          <div className="grid gap-4">
            <div className="grid gap-2"><Label htmlFor="c-to">Para</Label>
              <Select defaultValue="mayoreo"><SelectTrigger id="c-to" className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="mayoreo">Etiqueta: mayoreo</SelectItem><SelectItem value="cotizado">Etapa: Cotizado</SelectItem></SelectContent></Select></div>
            <div className="grid gap-2"><Label htmlFor="c-tpl">Plantilla aprobada por Meta</Label>
              <Select defaultValue="promo"><SelectTrigger id="c-tpl" className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="promo">promo_mayoreo_enero</SelectItem></SelectContent></Select></div>
            <dl className="grid grid-cols-3 gap-3 rounded-lg bg-muted/60 p-3">
              <div><dt className="text-xs text-muted-foreground">La reciben</dt><dd className="num text-xl font-semibold">42</dd></div>
              <div><dt className="text-xs text-muted-foreground">Sin permiso</dt><dd className="num text-xl font-semibold">9</dd></div>
              <div><dt className="text-xs text-muted-foreground">Costo estimado</dt><dd className="mt-1 text-sm font-semibold"><TBD>[COSTO]</TBD></dd></div>
            </dl>
            <Button>Revisar y enviar</Button>
          </div>
        </Panel>
      </div>
    </Page>
  )
}

const TODO: [string, [string, string, string, 'brand' | 'destructive' | 'outline', boolean][]][] = [
  ['Hoy', [['Confirmar precio de mayoreo para 40 bultos', 'Mariana Ortega · lo pidió en el chat', '17:00', 'brand', true], ['Contestar a Ricardo Pérez sobre su factura', 'Ricardo Pérez · el asistente te pasó el chat', 'Ya', 'destructive', true]]],
  ['Mañana', [['Confirmar entrega con Talleres Vega', 'Talleres Vega · entrega mié 22, 10:00', '09:00', 'outline', true]]],
  ['Esta semana', [['Llamar si no confirma la entrega', 'Mariana Ortega', 'Jue 23', 'outline', false], ['Enviar catálogo de impermeabilizantes', 'Carmen Ruiz · lo pidió por Instagram', 'Vie 24', 'outline', false]]],
]

export function Pendientes() {
  const [done, setDone] = useState<Record<string, boolean>>({})
  const open = TODO.flatMap(([, i]) => i).filter(([t]) => !done[t]).length
  return (
    <Page title="Pendientes" desc="Lo que quedó por hacer con tus clientes. El asistente crea un pendiente cuando promete algo que solo tú puedes confirmar."
      actions={<Button><PlusIcon />Nuevo pendiente</Button>}>
      <div className="flex flex-wrap items-center gap-4">
        <Badge variant="outline" className="num h-7 rounded-full px-3 text-[13px]">{open} abiertos</Badge>
        <span className="text-[13px] text-muted-foreground">Marca uno como hecho para probar.</span>
      </div>
      <div className="grid max-w-4xl gap-4">
        {TODO.map(([g, items]) => (
          <Panel key={g} title={g} action={<span className="num text-xs text-muted-foreground">{items.length}</span>} flush>
            <Lines>
              {items.map(([t, s, when, tone, bot]) => (
                <Row key={t} className={cn(done[t] && 'opacity-50')}>
                  <Checkbox id={t} checked={!!done[t]} onCheckedChange={(v) => setDone((d) => ({ ...d, [t]: !!v }))} />
                  <Label htmlFor={t} className="block flex-1 font-normal"><Text title={<span className={cn(done[t] && 'line-through')}>{t}</span>} sub={s} /></Label>
                  {bot && <Badge variant="outline" className="hidden sm:inline-flex">Asistente</Badge>}
                  <Badge variant={tone} className="num rounded-full">{when}</Badge>
                </Row>
              ))}
            </Lines>
          </Panel>
        ))}
      </div>
    </Page>
  )
}
