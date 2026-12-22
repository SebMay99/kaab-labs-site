import { useEffect, useRef, useState } from 'react'
import { Chat, type Msg } from '@/components/chat'
import { cn } from '@/lib/utils'

type Script = { id: string; label: string; caption: string; handle: string; name: string; sub: string; initials: string; msgs: Msg[] }

// Sample conversations. Business names match the live demo profiles where they exist.
const SCRIPTS: Script[] = [
  {
    id: 'citas', label: 'Citas', caption: 'Consultorio: agenda en horarios libres, manda la ubicación y recuerda la cita.',
    name: 'Consultorio Dra. Lucía Herrera', handle: 'dra.luciaherrera', sub: 'en línea', initials: 'LH',
    msgs: [
      { from: 'c', text: 'Hola, ¿tienen cita para mañana en la tarde?', time: '21:42' },
      { from: 'b', text: '¡Hola! Soy el asistente del consultorio. Mañana martes la Dra. Herrera tiene estos horarios libres:', time: '21:42', slots: ['16:00', '17:00', '18:30'] },
      { from: 'c', text: 'A las 5, por favor', time: '21:43' },
      { from: 'b', text: '¿A nombre de quién la agendo?', time: '21:43' },
      { from: 'c', text: 'Ana López', time: '21:43' },
      { from: 'b', text: 'Listo, Ana. Tu cita quedó el martes 22 a las 17:00. La consulta general cuesta $600.', time: '21:44' },
      { from: 'c', text: '¿Dónde están?', time: '21:44' },
      { from: 'b', text: 'Aquí está la ubicación. Hay estacionamiento en la calle.', time: '21:44', loc: { title: 'Consultorio Dra. Lucía Herrera', address: 'Av. Zaragoza 120, Col. Centro' } },
      { from: 'c', text: 'Gracias', time: '21:45' },
      { from: 'b', text: 'A ti. Mañana a mediodía te mando un recordatorio.', time: '21:45' },
    ],
  },
  {
    id: 'cotizacion', label: 'Cotización', caption: 'Ferretería: revisa si la obra está en su zona, manda una sola cotización en PDF y cobra con Mercado Pago.',
    name: 'Ferretería El Tornillo', handle: 'ferreteria.eltornillo', sub: 'Cuenta de empresa', initials: 'ET',
    msgs: [
      { from: 'c', text: 'Hola, necesito 12 bultos de cemento y 4 varillas de 3/8 para una obra. ¿Me los pueden llevar?', time: '11:41' },
      { from: 'b', text: '¡Claro! Para ver si llegamos y cuánto cuesta el envío, compárteme la ubicación de la obra o dime la colonia y el código postal.', time: '11:41' },
      { from: 'c', text: '', time: '11:42', loc: { title: 'Ubicación de la obra', address: 'Calle Allende 88, Col. Centro' } },
      { from: 'b', text: 'Sí llegamos a tu zona (Centro). Esta es tu cotización:\n12 × Cemento gris 50 kg   $2,784.00\n4 × Varilla 3/8" de 12 m   $714.00\nEnvío   $90.00\nTotal con IVA   $3,588.00', time: '11:42', doc: { name: 'Cotizacion-C-0012.pdf', meta: 'PDF · folio C-0012 · vigente 7 días' } },
      { from: 'c', text: 'Va, me la quedo. ¿Hoy me lo pueden llevar?', time: '11:44' },
      { from: 'b', text: 'Sí. Hoy tengo entrega a estas horas:', time: '11:44', slots: ['14:00', '16:00'] },
      { from: 'c', text: 'A las 4', time: '11:45' },
      { from: 'b', text: 'Para apartar tu entrega de hoy a las 16:00, paga aquí con Mercado Pago:', time: '11:45', pay: { title: 'Pagar $3,588.00', sub: 'Tarjeta, transferencia u OXXO', url: 'mercadopago.com.mx/checkout/C-0012' } },
      { from: 'c', text: 'Listo, ya pagué', time: '11:48' },
      { from: 'b', text: 'Recibimos tu pago de $3,588.00 de la cotización C-0012. ¡Gracias! Hoy a las 16:00 llega tu pedido a Calle Allende 88.', time: '11:48' },
      { from: 's', text: 'Javier, el dueño, recibió el aviso del pago' },
    ],
  },
  {
    id: 'inmobiliaria', label: 'Inmobiliaria', caption: 'Inmobiliaria: manda la ficha de la propiedad, agenda la visita con el asesor y comparte la ubicación.',
    name: 'Inmobiliaria Henequén', handle: 'henequen.inmobiliaria', sub: 'Mérida · en línea', initials: 'IH',
    msgs: [
      { from: 'c', text: 'Hola, vi la casa de Temozón Norte en su anuncio. ¿Sigue disponible?', time: '18:20' },
      { from: 'b', text: '¡Hola! Sí, sigue disponible. Esta es la ficha:', time: '18:20', card: { title: 'Casa en Temozón Norte', lines: ['3 recámaras · 2.5 baños · alberca', '220 m² de construcción', '$4,350,000 MXN'] } },
      { from: 'c', text: '¿Aceptan crédito Infonavit?', time: '18:21' },
      { from: 'b', text: 'Sí, el propietario acepta Infonavit y crédito bancario. ¿Te gustaría verla? Carlos, el asesor que la lleva, tiene estos horarios:', time: '18:21', slots: ['Jue 11:00', 'Sáb 10:00'] },
      { from: 'c', text: 'El sábado a las 10', time: '18:23' },
      { from: 'b', text: '¿Me das tu nombre para avisarle a Carlos?', time: '18:23' },
      { from: 'c', text: 'Roberto Canul', time: '18:23' },
      { from: 'b', text: 'Listo, Roberto. Visita el sábado 26 a las 10:00 con Carlos. Esta es la ubicación de la casa:', time: '18:24', loc: { title: 'Casa en Temozón Norte', address: 'Calle 15 x 22, Temozón Norte, Mérida' } },
      { from: 'c', text: 'Perfecto, ahí nos vemos', time: '18:24' },
    ],
  },
  {
    id: 'escala', label: 'Pasa a persona', caption: 'Lo que no le toca, no lo contesta: avisa a la persona indicada y se pausa.',
    name: 'Consultorio Dra. Lucía Herrera', handle: 'dra.luciaherrera', sub: 'en línea', initials: 'LH',
    msgs: [
      { from: 'c', text: 'Doctora, me salieron ronchas con la medicina que me dio', time: '22:10' },
      { from: 'b', text: 'Lo siento, Ana. Por aquí no puedo darte indicaciones médicas, así que ya le avisé a la Dra. Herrera para que te contacte. Si te cuesta respirar o se te hincha la cara, llama al 911.', time: '22:10' },
      { from: 's', text: 'Chat pasado a la Dra. Herrera · el asistente quedó en pausa' },
      { from: 'o', who: 'Dra. Lucía Herrera', text: 'Hola Ana, soy la Dra. Herrera. Ya vi tu mensaje. Te llamo en 5 minutos a este número.', time: '22:14' },
      { from: 'c', text: 'Gracias, doctora', time: '22:14' },
    ],
  },
  {
    id: 'dueno', label: 'Dueño en el chat', caption: 'El dueño entra al mismo chat, negocia y le devuelve la conversación al asistente.',
    name: 'Ferretería El Tornillo', handle: 'ferreteria.eltornillo', sub: 'Cuenta de empresa', initials: 'ET',
    msgs: [
      { from: 'c', text: 'Si me llevo 40 bultos de cemento, ¿me los dejan más baratos?', time: '12:02' },
      { from: 'b', text: 'Desde 30 bultos hay precio de mayoreo, pero lo confirma Javier, el encargado. Ya le avisé y te contesta en unos minutos.', time: '12:02' },
      { from: 's', text: 'Javier tomó el chat · el asistente se pausó' },
      { from: 'o', who: 'Javier · dueño', text: 'Hola Mariana, soy Javier. Si los recoges en la tienda, te los dejo en $219 el bulto.', time: '12:05' },
      { from: 'c', text: 'Va, paso el jueves', time: '12:06' },
      { from: 'o', who: 'Javier · dueño', text: 'Perfecto. Te dejo con el asistente para que te mande la cotización.', time: '12:06' },
      { from: 's', text: 'Javier le devolvió el chat al asistente' },
      { from: 'b', text: 'Esta es tu cotización con el precio que te dio Javier:\n40 × Cemento gris 50 kg   $8,760.00\nTotal con IVA   $8,760.00', time: '12:07', doc: { name: 'Cotizacion-C-0013.pdf', meta: 'PDF · folio C-0013 · vigente 7 días' } },
      { from: 'b', text: 'Te esperamos el jueves 23 desde las 8:00 en Calle Hidalgo 45. Pagas al recoger.', time: '12:07' },
    ],
  },
]

const CHANNELS = [
  { id: 'wa', label: 'WhatsApp' },
  { id: 'ig', label: 'Instagram' },
  { id: 'ms', label: 'Messenger' },
] as const
type Channel = (typeof CHANNELS)[number]['id']

/** Human-like pacing: people read, then type. Longer texts take longer. */
function delayFor(m: Msg) {
  const len = m.text.length
  if (m.from === 's') return 2200
  if (m.from === 'c') return Math.min(2600 + len * 45, 6500)
  if (m.from === 'o') return Math.min(3500 + len * 40, 8000)
  return Math.min(2200 + len * 22, 6000)
}

export function PhoneDemo() {
  const [idx, setIdx] = useState(0)
  const [ch, setCh] = useState<Channel>('wa')
  const [n, setN] = useState(1)
  const [typing, setTyping] = useState(false)
  const [auto, setAuto] = useState(true)
  const timer = useRef<number>(0)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const s = SCRIPTS[idx]

  useEffect(() => {
    const msgs = s.msgs
    if (reduce) { setN(msgs.length); return }
    if (n >= msgs.length) {
      if (!auto) return
      timer.current = window.setTimeout(() => {
        const next = (idx + 1) % SCRIPTS.length
        setIdx(next); setCh(CHANNELS[next % CHANNELS.length].id); setN(1)
      }, 7000)
      return () => clearTimeout(timer.current)
    }
    const m = msgs[n]
    const wait = delayFor(m)
    if (m.from === 'b' || m.from === 'o') {
      // A pause before the typing dots, then the dots for the rest of the time.
      timer.current = window.setTimeout(() => {
        setTyping(true)
        timer.current = window.setTimeout(() => { setTyping(false); setN(n + 1) }, wait - 900)
      }, 900)
    } else {
      timer.current = window.setTimeout(() => setN(n + 1), wait)
    }
    return () => clearTimeout(timer.current)
  }, [idx, n, reduce, auto, s.msgs])

  const restart = () => { clearTimeout(timer.current); setAuto(false); setN(1); setTyping(false) }
  const name = ch === 'ig' ? s.handle : s.name
  const sub = ch === 'wa' ? s.sub : ch === 'ig' ? s.name : 'Messenger'

  return (
    <div className="relative flex flex-col items-center gap-3">
      <div role="radiogroup" aria-label="Medio" className="flex rounded-lg border bg-card/80 p-1 backdrop-blur">
        {CHANNELS.map((c) => (
          <button key={c.id} type="button" role="radio" aria-checked={c.id === ch} onClick={() => { restart(); setCh(c.id) }}
            className={cn('h-7 rounded-md px-3 text-xs font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
              c.id === ch ? 'bg-background text-foreground shadow-xs ring-1 ring-border' : 'text-muted-foreground hover:text-foreground')}>
            {c.label}
          </button>
        ))}
      </div>
      <div role="tablist" aria-label="Casos de uso" className="flex max-w-[360px] flex-wrap justify-center gap-1.5">
        {SCRIPTS.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={i === idx} onClick={() => { restart(); setIdx(i) }}
            className={cn('h-7 rounded-full border px-3 text-xs font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
              i === idx ? 'border-primary bg-primary text-primary-foreground' : 'bg-card/80 text-muted-foreground backdrop-blur hover:text-foreground')}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="h-[600px] w-[min(320px,100%)] rounded-[46px] bg-gradient-to-b from-zinc-700 to-zinc-950 p-2.5 shadow-2xl shadow-black/40 ring-1 ring-white/10">
        <div className="h-full overflow-hidden rounded-[37px] [&>div>div:first-child]:pt-8">
          <Chat key={s.id + ch} msgs={s.msgs.slice(0, n)} ig={ch === 'ig'} ms={ch === 'ms'} name={name} sub={sub} initials={s.initials} botRight={false} labels typing={typing} />
        </div>
      </div>
      <p className="min-h-8 max-w-[320px] text-center text-xs text-muted-foreground" aria-live="polite">{s.caption} <span className="opacity-70">Conversación de ejemplo.</span></p>
    </div>
  )
}
