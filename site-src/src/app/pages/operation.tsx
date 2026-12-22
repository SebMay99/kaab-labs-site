import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DownloadIcon, SendIcon, ArrowRightIcon, ZapIcon, MessageSquareTextIcon, TrendingUpIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Chat } from '@/components/chat'
import { cn } from '@/lib/utils'
import { Page, Panel, Kpi, Status, Initials, Lines, Row, Text } from '../kit'
import { THREADS, CONVOS } from '../data'

const DAYS = [34, 41, 29, 52, 47, 38, 22, 45, 58, 51, 63, 49, 40, 27, 55, 61, 57, 66, 59, 44, 31, 62, 70, 64, 68, 58, 47, 36, 66, 72]

export function Resumen() {
  const [range, setRange] = useState('30')
  const days = range === '7' ? DAYS.slice(-7) : DAYS
  const top = Math.max(...days)
  return (
    <Page title="Buenas tardes, Luna" desc="Esto pasó con tus clientes en los últimos 30 días. El asistente atendió solo la mayor parte; abajo está lo que necesita de ti."
      actions={<><Button variant="outline"><DownloadIcon />Exportar</Button><Button><SendIcon />Pedir reporte</Button></>}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Conversaciones del mes" value={<>225 <span className="text-base font-normal text-muted-foreground">/ 400</span></>} foot={<Progress value={56} className="mt-1" />} />
        <Kpi label="Resueltas sin una persona" value="83%" foot={<><span className="inline-flex items-center gap-1 text-success"><TrendingUpIcon className="size-3" />+4 pts</span> vs. noviembre</>} />
        <Kpi label="Respuesta típica" value="3.4 s" foot="95% en menos de 5.3 s" />
        <Kpi label="Cotizado este mes" value="$86,400" foot="19 cotizaciones abiertas" />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Panel title="Mensajes por día" action={
          <ToggleGroup type="single" value={range} onValueChange={(v) => v && setRange(v)} className="rounded-lg bg-muted p-0.5">
            <ToggleGroupItem value="7" className="h-7">7 días</ToggleGroupItem><ToggleGroupItem value="30" className="h-7">30 días</ToggleGroupItem>
          </ToggleGroup>}>
          <div className="flex h-44 items-end gap-[3px]" role="img" aria-label={`Mensajes por día, entre ${Math.min(...days)} y ${top} por día`}>
            {days.map((v, i) => (
              <span key={i} title={`${v} mensajes`} style={{ height: `${(v / top) * 100}%` }}
                className={cn('flex-1 rounded-t-[3px] transition-all', i >= days.length - 7 ? 'bg-primary' : 'bg-primary/35')} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>{range === '7' ? '16 dic' : '22 nov'}</span><span>Hoy</span></div>
          <div className="mt-5 grid gap-2">
            <div className="flex h-2 overflow-hidden rounded-full"><span className="w-[78%] bg-success" /><span className="w-[22%] bg-[#e1306c]" /></div>
            <div className="flex gap-4 text-xs text-muted-foreground"><span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-success" />WhatsApp 78%</span><span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#e1306c]" />Instagram 22%</span></div>
          </div>
        </Panel>
        <Panel title="Necesita tu atención" action={<Badge variant="destructive" className="rounded-full">3</Badge>} flush>
          <Lines>
            {[
              ['destructive', 'Esperando a una persona', 'Ricardo Pérez pidió hablar con alguien hace 14 min', '/bandeja', 'Abrir chat'],
              ['brand', 'Precio de mayoreo por confirmar', 'Mariana Ortega · 40 bultos · hoy 17:00', '/cliente', 'Ver ficha'],
              ['info', '3 preguntas sin respuesta', 'El asistente no supo contestar sobre facturación', '/informacion', 'Responder'],
            ].map(([tone, t, s, to, b]) => (
              <Row key={t}>
                <span className={cn('size-2 shrink-0 rounded-full', tone === 'destructive' ? 'bg-destructive' : tone === 'brand' ? 'bg-primary' : 'bg-info')} />
                <Text title={t} sub={s} />
                <Button variant="outline" size="sm" asChild><Link to={to}>{b}</Link></Button>
              </Row>
            ))}
          </Lines>
        </Panel>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1fr_1.5fr]">
        <Panel title="Actividad reciente">
          <ol className="relative grid gap-5 border-l pl-5">
            {[
              ['Cotización enviada a Mariana Ortega', 'Hace 2 h · $4,872.00 · asistente'],
              ['Entrega agendada con Talleres Vega', 'Hace 3 h · mié 22, 10:00 · asistente'],
              ['Nuevo contacto por Instagram: @arq.paulina', 'Hace 4 h · anuncio de impermeabilizantes'],
              ['Tomaste el chat de Sofía Lara', 'Ayer 18:12 · desde WhatsApp Business'],
            ].map(([t, s], i) => (
              <li key={t} className="relative">
                <span className={cn('absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2 border-background', i === 0 ? 'bg-primary' : 'bg-muted-foreground/40')} />
                <div className="text-sm font-medium">{t}</div><div className="text-[13px] text-muted-foreground">{s}</div>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title="Del mensaje a la venta" action={<Button variant="ghost" size="sm" asChild><Link to="/embudo">Ver embudo<ArrowRightIcon /></Link></Button>}>
          <div className="grid gap-4">
            {([['Te escribieron', 116, 100], ['Pidieron precio', 54, 47], ['Agendaron entrega o visita', 31, 27], ['Compraron', 18, 16]] as const).map(([l, n, w]) => (
              <div key={l} className="grid gap-1.5">
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">{l}</span><span className="num font-medium">{n}</span></div>
                <Progress value={w} className="h-2" />
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </Page>
  )
}

const FILTERS = [['todas', 'Todas', 5], ['persona', 'Esperando persona', 1], ['asistente', 'Asistente', 3], ['cerradas', 'Cerradas', 1]] as const

export function Bandeja() {
  const [sel, setSel] = useState('rp')
  const [filter, setFilter] = useState('todas')
  const list = THREADS.filter((t) => filter === 'todas' || (filter === 'persona' && t.tone === 'destructive') || (filter === 'asistente' && t.state === 'Asistente') || (filter === 'cerradas' && t.state === 'Cerrado'))
  const th = THREADS.find((t) => t.id === sel)!
  const waiting = th.tone === 'destructive'
  return (
    <Page title="Bandeja en vivo" desc="Todas las conversaciones de WhatsApp e Instagram. Cuando tú contestas, aquí o desde WhatsApp Business, el asistente se pausa en ese chat."
      actions={<Button variant="outline"><MessageSquareTextIcon />Plantillas</Button>}>
      <ToggleGroup type="single" value={filter} onValueChange={(v) => v && setFilter(v)}>
        {FILTERS.map(([v, l, n]) => <ToggleGroupItem key={v} value={v} className="border-border">{l}<span className="num text-xs text-muted-foreground">{n}</span></ToggleGroupItem>)}
      </ToggleGroup>
      <Card className="grid gap-0 overflow-hidden py-0 lg:h-[640px] lg:grid-cols-[300px_1fr] xl:grid-cols-[300px_1fr_260px]">
        <div className="max-h-80 overflow-y-auto border-b lg:max-h-none lg:border-r lg:border-b-0" aria-label="Conversaciones">
          {list.map((t) => (
            <button key={t.id} type="button" onClick={() => setSel(t.id)} aria-current={t.id === sel}
              className={cn('flex w-full gap-3 border-b px-4 py-3.5 text-left transition-colors hover:bg-muted/50', t.id === sel && 'bg-muted/70 shadow-[inset_2px_0_0_var(--primary)]')}>
              <Initials name={t.name} className="size-9" />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2"><span className="truncate text-sm font-semibold">{t.name}</span><span className="num shrink-0 text-xs text-muted-foreground">{t.ago}</span></span>
                <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">{t.channel} · {t.last}</span>
                <span className="mt-2 block"><Status tone={t.tone}>{t.state}</Status></span>
              </span>
            </button>
          ))}
        </div>
        <div className="flex min-h-[520px] flex-col">
          <div className={cn('flex flex-wrap items-center gap-3 border-b px-4 py-2.5 text-[13px]', waiting ? 'bg-destructive/8 text-destructive' : 'bg-muted/40 text-muted-foreground')}>
            <ZapIcon className="size-4" /><span className="flex-1">{waiting ? 'Pidió una persona. El asistente esperará a que contestes.' : 'El asistente está atendiendo este chat.'}</span>
            <Button size="sm" variant={waiting ? 'default' : 'outline'}>Tomar el chat</Button>
          </div>
          <Chat key={sel} msgs={CONVOS[sel]} ig={th.channel === 'Instagram'} name={th.name} sub={th.channel} initials={th.name.replace('@', '').split(/[\s.]+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()} className="min-h-0 flex-1 [&>div:last-child]:hidden" fill />
          <form className="flex gap-2 border-t p-3" onSubmit={(e) => e.preventDefault()}>
            <label className="sr-only" htmlFor="reply">Responder</label>
            <Input id="reply" placeholder="Escribe para tomar el chat…" />
            <Button type="submit" size="icon" aria-label="Enviar"><SendIcon /></Button>
          </form>
        </div>
        <aside className="hidden gap-5 border-l p-5 xl:grid xl:content-start" aria-label="Contacto">
          <div className="flex items-center gap-3"><Initials name={th.name} className="size-11 text-sm" /><div><div className="font-semibold">{th.name}</div><div className="num text-[13px] text-muted-foreground">+52 55 8765 4321</div></div></div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 text-sm">
            <dt className="text-muted-foreground">Etapa</dt><dd><Status tone="brand">Cotizado</Status></dd>
            <dt className="text-muted-foreground">Compras</dt><dd className="num">1</dd>
            <dt className="text-muted-foreground">Valor</dt><dd className="num">$12,150</dd>
            <dt className="text-muted-foreground">Canal</dt><dd>{th.channel}</dd>
          </dl>
          <div className="flex flex-wrap gap-1.5"><Badge variant="outline">obra</Badge><Badge variant="outline">requiere factura</Badge></div>
          <Button variant="outline" asChild><Link to="/cliente">Abrir ficha</Link></Button>
        </aside>
      </Card>
    </Page>
  )
}
