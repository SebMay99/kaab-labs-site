import { useState } from 'react'
import { ArrowRightIcon, CalendarCheckIcon, CalculatorIcon, MessageCircleQuestionIcon, ShieldCheckIcon, UserRoundIcon, SparklesIcon, CheckIcon, PlusIcon } from 'lucide-react'
import { KaabLogo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme'
import { PhoneDemo } from './PhoneDemo'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const TBD = ({ children }: { children: React.ReactNode }) => <span className="text-brand-text">{children}</span>

function Section({ id, kicker, title, lead, children, className = '' }: { id?: string; kicker: string; title: React.ReactNode; lead?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-20 border-b py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl space-y-4">
          <p className="text-sm font-medium text-brand-text">{kicker}</p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-[44px] md:leading-[1.08]">{title}</h2>
          {lead && <p className="text-lg text-muted-foreground">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

const features = [
  { icon: CalendarCheckIcon, title: 'Agenda sin empalmes', text: 'Solo ofrece horarios libres de tu agenda real, se conecta con Google, Apple y Outlook, y manda recordatorio un día antes.', wide: true,
    demo: [['Mar 22 · 17:00 · Consulta general', 'Confirmada'], ['Mié 23 · 10:00 · Entrega de pedido', 'Confirmada']] },
  { icon: CalculatorIcon, title: 'Cotizaciones exactas', text: 'Toma los precios de tu catálogo y el total lo calcula el sistema, no la inteligencia artificial. No inventa números.', wide: true,
    demo: [['12 × Cemento gris 50 kg', '$3,240.00'], ['Total con IVA', '$4,872.00']] },
  { icon: MessageCircleQuestionIcon, title: 'Resuelve dudas', text: 'Horarios, ubicación, pagos y servicios. Lo que no sabe, no lo inventa: te lo pasa.' },
  { icon: UserRoundIcon, title: 'Te pasa el chat', text: 'Si el cliente pide una persona, te avisa y se calla. Contestas desde tu celular o desde el panel.' },
  { icon: ShieldCheckIcon, title: 'Datos protegidos', text: 'Un filtro quita datos sensibles antes de la inteligencia artificial. En consultorios nunca procesa datos de salud.' },
]

const faqs: [string, React.ReactNode][] = [
  ['¿Tengo que cambiar mi número de WhatsApp?', 'No. Usamos tu número y puedes seguir contestando desde la app de WhatsApp Business. Cuando tú escribes en un chat, el asistente se pausa en ese chat.'],
  ['¿Qué pasa si el asistente no sabe algo?', 'Le dice al cliente que una persona le contesta y te avisa. El panel te muestra las preguntas que no supo responder para que le agregues la respuesta.'],
  ['¿Es seguro para un consultorio?', 'El asistente solo maneja temas administrativos: citas, precios y dudas generales. Si un paciente manda síntomas, diagnósticos o recetas, el sistema lo bloquea antes de que llegue a la inteligencia artificial y te pasa el chat.'],
  ['¿Puedo cambiar mis precios y horarios?', 'Sí, desde tu panel y cuando quieras.'],
  ['¿Cuánto tarda en estar listo?', <><TBD>[Plazo por definir]</TBD> desde que nos das tu información.</>],
  ['¿Hay plazo forzoso?', <TBD>[Por definir]</TBD>],
]

const kanban = [
  { name: 'Nuevo', n: '48', deals: [['Jorge Medina', 'WhatsApp · hace 12 min'], ['@arq.paulina', 'Instagram · hace 1 h']] },
  { name: 'Cotizado', n: '$86,400', deals: [['Mariana Ortega', '$4,872.00 · pendiente 17:00'], ['Ricardo Pérez', '$12,150.00']] },
  { name: 'Agendado', n: '11', deals: [['Talleres Vega', 'Entrega mié 22, 10:00']] },
  { name: 'Cliente', n: '7', deals: [['Obras Delta', '3 compras · $38,900']] },
]

export default function Landing() {
  const [sent, setSent] = useState(false)
  return (
    <div className="min-h-svh">
      <div className="border-b bg-muted/40 px-4 py-1.5 text-center text-xs text-muted-foreground">Borrador privado, pendiente de aprobación. Lo que va entre corchetes falta por decidir.</div>

      <header className="sticky top-0 z-40 border-b bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-4 sm:px-6">
          <a href="#inicio" aria-label="Kaab Labs, inicio"><KaabLogo /></a>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex" aria-label="Secciones">
            <a className="hover:text-foreground" href="#producto">Producto</a>
            <a className="hover:text-foreground" href="#crm">CRM</a>
            <a className="hover:text-foreground" href="#precio">Precio</a>
            <a className="hover:text-foreground" href="#preguntas">Preguntas</a>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" className="hidden sm:inline-flex" asChild><a href="app/">Ver demo</a></Button>
            <Button asChild><a href="#demo">Agenda una llamada</a></Button>
          </div>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden border-b">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_35%,transparent_100%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-56 -right-40 size-[720px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_22%,transparent),transparent_62%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 md:pt-24 md:pb-28 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Badge variant="outline" className="h-7 gap-2 rounded-full bg-card/70 pr-3 pl-1 text-[13px] font-normal backdrop-blur">
              <Badge variant="brand" className="rounded-full">Nuevo</Badge>WhatsApp, Instagram y Messenger en un solo asistente
            </Badge>
            <h1 className="mt-6 text-[42px] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[68px]">
              Tu negocio contesta solo. <span className="text-muted-foreground">Tú decides cuándo entrar.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              <TBD>[Nombre del producto]</TBD> agenda citas, da precios exactos de tu catálogo y resuelve dudas a cualquier hora. Cuando hace falta una persona, te pasa el chat. Cada cliente queda en tu CRM sin que captures nada.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild><a href="#demo">Agenda una llamada <ArrowRightIcon /></a></Button>
              <Button size="lg" variant="outline" asChild><a href="app/">Explorar la demo del panel</a></Button>
            </div>
            <Separator className="my-10 max-w-lg" />
            <dl className="grid max-w-lg gap-5 sm:grid-cols-3">
              {[['Respuesta en segundos', 'las 24 horas'], ['Precios sin errores', 'los calcula el sistema'], ['Hecho en México', 'para negocios de aquí']].map(([a, b]) => (
                <div key={a}><dt className="text-sm font-semibold">{a}</dt><dd className="text-sm text-muted-foreground">{b}</dd></div>
              ))}
            </dl>
          </div>
          <PhoneDemo />
        </div>
      </section>

      <Section id="producto" kicker="Producto" title="Lo repetitivo lo resuelve el asistente. Lo importante sigue siendo tuyo." lead="Atiende igual a las 11 de la noche que a las 11 de la mañana, y sabe cuándo parar.">
        <div className="grid gap-4 md:grid-cols-6">
          {features.map((f) => (
            <Card key={f.title} className={`gap-4 bg-gradient-to-b from-card to-background ${f.wide ? 'md:col-span-3' : 'md:col-span-2'}`}>
              <CardHeader>
                <span className="mb-3 grid size-10 place-items-center rounded-lg bg-primary/12 text-brand-text ring-1 ring-primary/20"><f.icon className="size-5" /></span>
                <CardTitle className="text-[17px]">{f.title}</CardTitle>
                <CardDescription className="text-[15px] leading-relaxed">{f.text}</CardDescription>
              </CardHeader>
              {f.demo && (
                <CardContent className="grid gap-2">
                  {f.demo.map(([a, b], i) => (
                    <div key={a} className="flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2.5 text-[13px]">
                      <span className={f.title.startsWith('Cot') ? 'num' : ''}>{a}</span>
                      {f.title.startsWith('Agenda')
                        ? <Badge variant="success"><CheckIcon />{b}</Badge>
                        : <span className={`num ${i === 1 ? 'font-semibold text-brand-text' : ''}`}>{b}</span>}
                    </div>
                  ))}
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </Section>

      <Section id="crm" kicker="CRM" title="Un CRM que se llena solo." lead="Cada persona que escribe queda registrada con su historial, sus citas y sus cotizaciones. Tú solo das seguimiento.">
        <div className="overflow-hidden rounded-xl border bg-card shadow-2xl shadow-black/20">
          <div className="flex items-center gap-2 border-b bg-muted/40 px-4 py-3">
            {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-border" />)}
            <span className="num ml-3 text-xs text-muted-foreground">kaab.app/embudo</span>
          </div>
          <div className="grid md:grid-cols-[200px_1fr]">
            <div className="hidden border-r bg-sidebar p-3 md:grid md:content-start md:gap-0.5">
              {['Resumen', 'Bandeja en vivo', 'Clientes', 'Embudo', 'Pendientes', 'Agenda', 'Catálogo'].map((x) => (
                <span key={x} className={`rounded-md px-2.5 py-1.5 text-[13px] ${x === 'Embudo' ? 'bg-sidebar-accent font-medium text-foreground' : 'text-muted-foreground'}`}>{x}</span>
              ))}
            </div>
            <div className="grid gap-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-lg font-semibold tracking-tight">Embudo</span><span className="text-xs text-muted-foreground">Últimos 30 días</span></div>
              <div className="grid auto-cols-[minmax(190px,1fr)] grid-flow-col gap-3 overflow-x-auto pb-1">
                {kanban.map((c) => (
                  <div key={c.name} className="grid content-start gap-2 rounded-lg border bg-muted/30 p-2.5">
                    <div className="flex justify-between px-1 text-[13px] font-semibold"><span>{c.name}</span><span className="num font-normal text-muted-foreground">{c.n}</span></div>
                    {c.deals.map(([a, b]) => (
                      <div key={a} className="rounded-md border bg-card p-2.5"><div className="text-[13px] font-medium">{a}</div><div className="num text-xs text-muted-foreground">{b}</div></div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">Vista de ejemplo con datos inventados.</span>
                <Button variant="outline" size="sm" asChild><a href="app/#/embudo">Abrir la demo completa <ArrowRightIcon /></a></Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section kicker="Cómo arrancamos" title="Nosotros lo configuramos. Tú lo apruebas.">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[['Platicamos', 'Nos cuentas tus servicios, precios, horarios y qué casos quieres atender tú.'], ['Lo configuramos', 'Cargamos tu catálogo y tu agenda, y armamos la conversación de tu negocio.'], ['Lo pruebas', 'Antes de que lo vea un cliente, lo pruebas desde tu panel hasta que te convenza.'], ['Sale en vivo', 'Conectamos tu WhatsApp, Instagram y Messenger. Sigues usando WhatsApp Business en tu celular.']].map(([t, d], i) => (
            <li key={t}>
              <Card className="h-full gap-3 py-5">
                <CardHeader className="px-5"><span className="num text-[13px] text-brand-text">0{i + 1}</span><CardTitle className="text-base">{t}</CardTitle><CardDescription className="text-[14.5px] leading-relaxed">{d}</CardDescription></CardHeader>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <section id="precio" className="scroll-mt-20 border-b py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm font-medium text-brand-text">Precio</p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-[44px] md:leading-[1.08]">Un precio claro, sin sorpresas.</h2>
            <p className="text-lg text-muted-foreground">Una mensualidad que ya incluye tus conversaciones. Si creces, pagas solo lo extra y lo ves en tu panel al momento.</p>
            <p className="text-sm text-muted-foreground">Una conversación es una ventana de 24 horas con un cliente, sin importar cuántos mensajes se manden. Los cargos de WhatsApp de Meta van incluidos.</p>
          </div>
          <Card className="relative overflow-hidden shadow-2xl shadow-black/20 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-primary before:to-transparent">
            <CardHeader>
              <CardDescription>Mensualidad</CardDescription>
              <div className="flex flex-wrap items-baseline gap-2"><span className="num text-5xl font-semibold tracking-tighter sm:text-6xl">$2,490</span><span className="text-muted-foreground">MXN al mes</span></div>
            </CardHeader>
            <CardContent className="grid gap-0">
              {[['Conversaciones incluidas', '400 al mes'], ['Conversación extra', '$3 MXN'], ['Uso de inteligencia artificial', 'Según consumo, visible en tu panel'], ['Alta y configuración', <TBD key="a">[$3,990 MXN, pago único]</TBD>], ['WhatsApp, Instagram, Messenger y CRM', 'Incluidos']].map(([a, b]) => (
                <div key={String(a)} className="flex flex-col justify-between gap-1 border-t py-3 text-[14.5px] sm:flex-row sm:gap-6">
                  <span className="text-muted-foreground">{a}</span><span className="font-medium sm:text-right">{b}</span>
                </div>
              ))}
              <Button size="lg" className="mt-4 w-full" asChild><a href="#demo">Agenda una llamada</a></Button>
              <p className="mt-3 text-xs text-muted-foreground">Precios sin IVA.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Section id="preguntas" kicker="Preguntas" title="Preguntas frecuentes">
        <div className="max-w-3xl divide-y border-y">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                {q}<PlusIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section id="demo" className="relative scroll-mt-20 overflow-hidden py-20 md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_420px]">
          <div>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] text-balance md:text-[52px] md:leading-[1.05]">Míralo atender a tus clientes.</h2>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">En una llamada te mostramos el asistente contestando como lo haría en tu WhatsApp, con tus propios servicios.</p>
          </div>
          <Card>
            <CardContent>
              <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
                <div className="grid gap-2"><Label htmlFor="nombre">Tu nombre</Label><Input id="nombre" autoComplete="name" /></div>
                <div className="grid gap-2"><Label htmlFor="tel">WhatsApp</Label><Input id="tel" type="tel" autoComplete="tel" /></div>
                <div className="grid gap-2">
                  <Label htmlFor="giro">Giro</Label>
                  <Select defaultValue="consultorio">
                    <SelectTrigger id="giro"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultorio">Consultorio médico o dental</SelectItem>
                      <SelectItem value="belleza">Peluquería, estética o spa</SelectItem>
                      <SelectItem value="comercio">Tienda o ferretería</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button size="lg" type="submit"><SparklesIcon />Quiero mi llamada</Button>
                <p role="status" className="min-h-5 text-xs text-muted-foreground">{sent ? 'Es un borrador: el formulario todavía no envía datos.' : ''}</p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t py-8 text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <KaabLogo compact className="text-foreground" />
          <span>© 2026 Kaab Labs · México · <a className="hover:text-foreground" href="app/">Demo del panel</a> · <TBD>[Aviso de privacidad]</TBD></span>
        </div>
      </footer>
    </div>
  )
}
