import { useState } from 'react'
import { PlusIcon, LockIcon, CalendarDaysIcon, UploadIcon, SearchIcon, MessageSquareTextIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { Page, Panel, Kpi, Status, Lines, Row, Text } from '../kit'

type Ev = { t: string; title: string; who: string; blocked?: boolean; tentative?: boolean }
const WEEK: { d: string; n: string; today?: boolean; evs: Ev[] }[] = [
  { d: 'Lun', n: '21', evs: [{ t: '09:00', title: 'Recoge pedido', who: 'Sofía Méndez · asistente' }] },
  { d: 'Mar', n: '22', today: true, evs: [{ t: '10:00', title: 'Entrega de pedido', who: 'Talleres Vega · asistente' }, { t: '13:00', title: 'Visita a obra', who: 'Constructora Alba · panel' }] },
  { d: 'Mié', n: '23', evs: [{ t: '16:30', title: 'Recoge pedido', who: 'Sofía Lara · asistente' }] },
  { d: 'Jue', n: '24', evs: [{ t: 'Todo el día', title: 'Cerrado por Nochebuena', who: 'Bloqueado en el panel', blocked: true }] },
  { d: 'Vie', n: '25', evs: [{ t: 'Todo el día', title: 'Cerrado por Navidad', who: 'Bloqueado en el panel', blocked: true }] },
  { d: 'Sáb', n: '26', evs: [{ t: '11:00', title: 'Entrega en Coyoacán', who: 'Mariana Ortega · por confirmar', tentative: true }] },
]

export function Agenda() {
  const [view, setView] = useState('semana')
  return (
    <Page title="Agenda" desc="Esta agenda es la fuente de verdad: el asistente solo ofrece horarios libres de aquí y nunca empalma dos citas."
      actions={<><Button variant="outline"><LockIcon />Bloquear horario</Button><Button><PlusIcon />Agendar</Button></>}>
      <div className="flex flex-wrap items-center gap-3">
        <ToggleGroup type="single" value={view} onValueChange={(v) => v && setView(v)} className="rounded-lg bg-muted p-0.5">
          <ToggleGroupItem value="dia" className="h-7">Día</ToggleGroupItem><ToggleGroupItem value="semana" className="h-7">Semana</ToggleGroupItem><ToggleGroupItem value="mes" className="h-7">Mes</ToggleGroupItem>
        </ToggleGroup>
        <div className="flex items-center gap-1"><Button variant="ghost" size="icon" aria-label="Semana anterior"><ChevronLeftIcon /></Button><Button variant="ghost" size="icon" aria-label="Semana siguiente"><ChevronRightIcon /></Button></div>
        <span className="text-sm font-medium">21 al 26 de diciembre</span>
      </div>
      <Card className="gap-0 overflow-hidden py-0">
        <div className="grid sm:grid-cols-3 lg:grid-cols-6">
          {WEEK.map((day) => (
            <div key={day.n} className={cn('grid min-h-56 content-start gap-2 border-b p-3 sm:border-r', day.today && 'bg-primary/5')}>
              <div className="flex items-baseline gap-2 pb-1 text-xs text-muted-foreground">{day.d}
                <span className={cn('num grid size-7 place-items-center rounded-full text-sm font-semibold', day.today ? 'bg-primary text-primary-foreground' : 'text-foreground')}>{day.n}</span></div>
              {day.evs.map((e) => (
                <div key={e.title} className={cn('grid gap-0.5 rounded-md border-l-2 p-2.5 text-[13px]',
                  e.blocked ? 'border-muted-foreground/40 bg-[repeating-linear-gradient(135deg,var(--muted),var(--muted)_6px,transparent_6px,transparent_12px)] text-muted-foreground'
                    : e.tentative ? 'border-dashed border-primary bg-primary/5' : 'border-primary bg-primary/12')}>
                  <span className="num text-xs text-muted-foreground">{e.t}</span><span className="font-medium">{e.title}</span><span className="text-xs text-muted-foreground">{e.who}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Calendarios conectados" flush>
          <Lines>
            {[['Google Calendar', 'Conectado · luna@ejemplo.mx', true], ['Apple Calendar', 'Suscrito por enlace', true], ['Outlook', 'Sin conectar', false]].map(([n, s, on]) => (
              <Row key={String(n)}>
                <span className="grid size-9 place-items-center rounded-lg border bg-muted/50"><CalendarDaysIcon className="size-4" /></span>
                <Text title={n} sub={s} />
                {on ? <Status tone="success">Activo</Status> : <Button variant="outline" size="sm">Conectar</Button>}
              </Row>
            ))}
          </Lines>
        </Panel>
        <Panel title="Horario de atención" action={<Button variant="ghost" size="sm">Editar</Button>}>
          <dl className="grid grid-cols-[1fr_auto] gap-y-3 text-sm">
            {[['Lunes a viernes', '8:00 – 19:00'], ['Sábado', '9:00 – 14:00'], ['Domingo', 'Cerrado'], ['Entregas', '10:00 y 13:00']].map(([a, b]) => (
              <div key={a} className="contents"><dt className="text-muted-foreground">{a}</dt><dd className="num text-right font-medium">{b}</dd></div>
            ))}
          </dl>
        </Panel>
      </div>
    </Page>
  )
}

const ITEMS: [string, string, string, string, string, string, boolean, string][] = [
  ['CEM-50', 'Cemento gris 50 kg', 'bulto', '$270.00', '$248.00', '312', true, 'obra'],
  ['VAR-38', 'Varilla corrugada 3/8"', 'pieza', '$240.00', '$226.00', '540', true, 'obra'],
  ['IMP-19', 'Impermeabilizante acrílico 5 años 19 L', 'cubeta', '$1,890.00', '$1,760.00', '14', true, 'pintura'],
  ['BLK-15', 'Block hueco 15 × 20 × 40', 'pieza', '$18.50', '$16.90', '2,400', true, 'obra'],
  ['ARE-M3', 'Arena de río', 'm³', '$650.00', '—', 'Bajo pedido', true, 'obra'],
  ['MAL-10', 'Malla electrosoldada 6-6/10-10', 'rollo', '$2,340.00', '$2,190.00', '0', false, 'obra'],
  ['PIN-VB', 'Pintura vinílica blanca 19 L', 'cubeta', '$1,420.00', '$1,330.00', '22', true, 'pintura'],
]

export function Catalogo() {
  const [f, setF] = useState('todo')
  const rows = ITEMS.filter((i) => f === 'todo' || (f === 'agotados' ? !i[6] : i[7] === f))
  return (
    <Page title="Catálogo" desc="El asistente cotiza solo con estos precios. El total lo calcula el sistema, nunca la inteligencia artificial, así que no inventa números."
      actions={<><Button variant="outline"><UploadIcon />Importar Excel</Button><Button><PlusIcon />Nuevo producto</Button></>}>
      <div className="grid gap-4 sm:grid-cols-3">
        <Kpi label="Productos" value="248" foot="7 agotados" />
        <Kpi label="Mayoreo" value="30+" foot="piezas o bultos por producto" />
        <Kpi label="Última actualización" value="Hoy" foot="Importado de Excel, 09:12" />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-72"><SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Buscar producto" placeholder="Buscar producto o clave" className="pl-8" /></div>
        <ToggleGroup type="single" value={f} onValueChange={(v) => v && setF(v)}>
          <ToggleGroupItem value="todo">Todo</ToggleGroupItem><ToggleGroupItem value="obra">Obra negra</ToggleGroupItem><ToggleGroupItem value="pintura">Pintura</ToggleGroupItem><ToggleGroupItem value="agotados">Agotados</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <Card className="gap-0 overflow-hidden py-0">
        <Table>
          <TableHeader className="bg-muted/40"><TableRow><TableHead className="pl-5">Clave</TableHead><TableHead>Producto</TableHead><TableHead>Unidad</TableHead><TableHead className="text-right">Precio</TableHead><TableHead className="text-right">Mayoreo</TableHead><TableHead className="text-right">Existencia</TableHead><TableHead className="pr-5">Estado</TableHead></TableRow></TableHeader>
          <TableBody>
            {rows.map(([sku, n, u, p, m, s, on]) => (
              <TableRow key={sku}>
                <TableCell className="num pl-5 text-xs text-muted-foreground">{sku}</TableCell><TableCell className="font-medium">{n}</TableCell><TableCell className="text-muted-foreground">{u}</TableCell>
                <TableCell className="num text-right">{p}</TableCell><TableCell className="num text-right text-muted-foreground">{m}</TableCell><TableCell className="num text-right">{s}</TableCell>
                <TableCell className="pr-5">{on ? <Status tone="success">Se ofrece</Status> : <Status tone="destructive">Agotado</Status>}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </Page>
  )
}

export function Informacion() {
  return (
    <Page title="Información" desc="Lo que el asistente sabe de tu negocio. Si algo no está aquí, no lo inventa: le dice al cliente que una persona le contesta."
      actions={<Button><MessageSquareTextIcon />Probar al asistente</Button>}>
      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="Respuestas que usa el asistente" action={<Button variant="ghost" size="sm"><PlusIcon />Agregar</Button>} flush>
          <Lines>
            {[['¿Hacen entregas a domicilio?', 'Sí, en Coyoacán, Tlalpan y Benito Juárez de lunes a sábado. Envío gratis desde $3,000.', 38], ['¿Qué formas de pago aceptan?', 'Efectivo, tarjeta de débito y crédito, y transferencia. Meses sin intereses desde $5,000.', 27], ['¿Dónde están?', 'Av. Ejemplo 123, col. Centro, CDMX. Estacionamiento para clientes.', 19], ['¿Dan factura?', 'Sí. Pide tu factura el mismo mes de la compra con tu RFC y uso de CFDI.', 11]].map(([q, a, n]) => (
              <Row key={String(q)} className="items-start"><Text title={q} sub={a} /><Badge variant="outline" className="num">{n} usos</Badge></Row>
            ))}
          </Lines>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Preguntas sin respuesta" action={<Badge variant="brand" className="rounded-full">3</Badge>} flush>
            <Lines>
              {[['¿Puedo facturar una compra de noviembre?', 'Ricardo Pérez · hoy'], ['¿Rentan revolvedora?', 'Jorge Medina · ayer'], ['¿Tienen tablaroca de 1/2?', '@arq.paulina · lun']].map(([q, s]) => (
                <Row key={q}><Text title={q} sub={s} /><Button variant="outline" size="sm">Responder</Button></Row>
              ))}
            </Lines>
          </Panel>
          <Panel title="Datos del negocio">
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
              {[['Nombre', 'Ferretería Luna'], ['Giro', 'Ferretería y materiales'], ['Teléfono', '55 1234 0000'], ['Sitio', 'ferreterialuna.mx']].map(([a, b]) => (
                <div key={a} className="contents"><dt className="text-muted-foreground">{a}</dt><dd className="text-right font-medium">{b}</dd></div>
              ))}
            </dl>
          </Panel>
        </div>
      </div>
    </Page>
  )
}
