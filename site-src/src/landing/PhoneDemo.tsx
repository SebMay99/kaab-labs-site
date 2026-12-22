import { useEffect, useRef, useState } from 'react'
import { Chat, type Msg } from '@/components/chat'
import { cn } from '@/lib/utils'

type Script = { id: string; label: string; caption: string; ig?: boolean; name: string; sub: string; initials: string; msgs: Msg[] }

// Sample conversations. Business names match the live demo profiles where they exist.
const SCRIPTS: Script[] = [
  {
    id: 'citas', label: 'Citas', caption: 'Consultorio: agenda solo en horarios libres y manda recordatorio.',
    name: 'Consultorio Dra. Lucía Herrera', sub: 'en línea', initials: 'LH',
    msgs: [
      { from: 'c', text: 'Hola, ¿tienen cita para mañana en la tarde?', time: '21:42' },
      { from: 'b', text: '¡Hola! Soy el asistente del consultorio. Mañana martes tengo estos horarios libres:', time: '21:42', slots: ['16:00', '17:00', '18:30'] },
      { from: 'c', text: 'A las 5, por favor. ¿Cuánto cuesta la consulta?', time: '21:43' },
      { from: 'b', text: 'Listo, quedó tu cita el martes 22 a las 17:00 con la Dra. Herrera. La consulta general cuesta $600. Un día antes te mando recordatorio.', time: '21:43' },
      { from: 'c', text: 'Perfecto, gracias', time: '21:44' },
    ],
  },
  {
    id: 'cotizacion', label: 'Cotización', caption: 'Ferretería: cotiza con precios del catálogo; el total lo calcula el sistema.',
    name: 'Ferretería El Tornillo', sub: 'Cuenta de empresa', initials: 'ET',
    msgs: [
      { from: 'c', text: '¿Cuánto me salen 12 bultos de cemento y 4 varillas de 3/8?', time: '11:41' },
      { from: 'b', text: 'Te paso la cotización:\n12 × Cemento gris 50 kg   $3,240.00\n4 × Varilla 3/8"   $960.00\nIVA   $672.00\nTotal   $4,872.00', time: '11:42' },
      { from: 'c', text: '¿Me lo llevan a la obra?', time: '11:43' },
      { from: 'b', text: 'Sí, el envío es gratis desde $3,000. Mañana tengo entrega a estas horas:', time: '11:43', slots: ['10:00', '13:00'] },
      { from: 'c', text: 'A las 10', time: '11:44' },
      { from: 'b', text: 'Listo, entrega mañana a las 10:00. Te mando la cotización en PDF y el enlace para pagar.', time: '11:44' },
    ],
  },
  {
    id: 'inmobiliaria', label: 'Inmobiliaria', caption: 'Inmobiliaria: responde por la propiedad del anuncio y agenda la visita con un asesor.',
    name: 'Inmobiliaria Henequén', sub: 'Mérida · en línea', initials: 'IH',
    msgs: [
      { from: 'c', text: 'Hola, vi la casa de Temozón Norte en su anuncio. ¿Sigue disponible?', time: '18:20' },
      { from: 'b', text: 'Sí, sigue disponible. Te comparto la ficha:', time: '18:20', card: { title: 'Casa en Temozón Norte', lines: ['3 recámaras · 2.5 baños · alberca', '220 m² de construcción', '$4,350,000 MXN'] } },
      { from: 'c', text: '¿Aceptan crédito Infonavit?', time: '18:21' },
      { from: 'b', text: 'Sí, el propietario acepta crédito bancario e Infonavit. ¿Quieres verla? Carlos, el asesor, tiene estos horarios:', time: '18:21', slots: ['Jue 11:00', 'Sáb 10:00'] },
      { from: 'c', text: 'El sábado', time: '18:22' },
      { from: 'b', text: 'Listo, visita el sábado 26 a las 10:00 con Carlos. Te mando la ubicación un día antes.', time: '18:22' },
    ],
  },
  {
    id: 'instagram', label: 'Instagram', ig: true, caption: 'Estética: contesta los mensajes de Instagram y aparta el lugar.',
    name: 'estudio.luna', sub: 'Estética · activo ahora', initials: 'EL',
    msgs: [
      { from: 'c', text: 'Hola, ¿cuánto cuesta corte y tinte?', time: '19:05' },
      { from: 'b', text: '¡Hola! Corte de dama $350 y tinte desde $900. Juntos quedan en $1,250. ¿Te aparto un lugar?', time: '19:05' },
      { from: 'c', text: 'Sí, el sábado en la mañana', time: '19:06' },
      { from: 'b', text: 'El sábado 26 tengo estos horarios con Mariana:', time: '19:06', slots: ['10:00', '11:30'] },
      { from: 'c', text: 'A las 10', time: '19:06' },
      { from: 'b', text: 'Listo, quedaste el sábado 26 a las 10:00. El viernes te mando recordatorio.', time: '19:07' },
    ],
  },
  {
    id: 'escala', label: 'Pasa a persona', caption: 'Lo que no le toca, no lo contesta: avisa a la persona indicada y se pausa.',
    name: 'Consultorio Dra. Lucía Herrera', sub: 'en línea', initials: 'LH',
    msgs: [
      { from: 'c', text: 'Doctora, me salieron ronchas con la medicina que me dio', time: '22:10' },
      { from: 'b', text: 'Por aquí no puedo darte indicaciones médicas. Ya le avisé a la Dra. Herrera para que te contacte. Si te cuesta respirar o te sientes muy mal, llama al 911.', time: '22:10' },
      { from: 's', text: 'Chat pasado a la Dra. Herrera · el asistente quedó en pausa' },
      { from: 'o', who: 'Dra. Lucía Herrera', text: 'Hola Ana, soy la Dra. Herrera. Te llamo en 5 minutos a este número.', time: '22:14' },
      { from: 'c', text: 'Gracias doctora', time: '22:14' },
    ],
  },
  {
    id: 'dueno', label: 'Dueño en el chat', caption: 'El dueño entra al mismo chat, negocia y le devuelve la conversación al asistente.',
    name: 'Ferretería El Tornillo', sub: 'Cuenta de empresa', initials: 'ET',
    msgs: [
      { from: 'c', text: 'Si me llevo 40 bultos de cemento, ¿me lo dejan más barato?', time: '12:02' },
      { from: 'b', text: 'Para más de 30 bultos hay precio de mayoreo. Le aviso a Javier para que te lo confirme.', time: '12:02' },
      { from: 's', text: 'Javier tomó el chat · el asistente se pausó' },
      { from: 'o', who: 'Javier · dueño', text: 'Hola Mariana, soy Javier. Te lo dejo en $235 el bulto si lo recoges el jueves.', time: '12:05' },
      { from: 'c', text: 'Trato hecho', time: '12:05' },
      { from: 'o', who: 'Javier · dueño', text: 'Perfecto. El asistente te manda la cotización.', time: '12:06' },
      { from: 's', text: 'Javier le devolvió el chat al asistente' },
      { from: 'b', text: 'Cotización actualizada:\n40 × Cemento gris 50 kg   $9,400.00\nIVA   $1,504.00\nTotal   $10,904.00\nRecoges el jueves 23 desde las 8:00.', time: '12:06' },
    ],
  },
]

export function PhoneDemo() {
  const [idx, setIdx] = useState(0)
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
      timer.current = window.setTimeout(() => { setIdx((idx + 1) % SCRIPTS.length); setN(1) }, 3400)
      return () => clearTimeout(timer.current)
    }
    const next = msgs[n].from
    if (next === 'b' || next === 'o') {
      setTyping(true)
      timer.current = window.setTimeout(() => { setTyping(false); setN(n + 1) }, next === 'o' ? 2000 : 1500)
    } else {
      timer.current = window.setTimeout(() => setN(n + 1), next === 's' ? 900 : 1200)
    }
    return () => clearTimeout(timer.current)
  }, [idx, n, reduce, auto, s.msgs])

  const pick = (i: number) => { clearTimeout(timer.current); setAuto(false); setIdx(i); setN(1); setTyping(false) }

  return (
    <div className="relative flex flex-col items-center gap-4">
      <div role="tablist" aria-label="Casos de uso" className="flex max-w-[360px] flex-wrap justify-center gap-1.5">
        {SCRIPTS.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={i === idx} onClick={() => pick(i)}
            className={cn('h-7 rounded-full border px-3 text-xs font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
              i === idx ? 'border-primary bg-primary text-primary-foreground' : 'bg-card/80 text-muted-foreground backdrop-blur hover:text-foreground')}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="h-[600px] w-[min(320px,100%)] rounded-[46px] bg-gradient-to-b from-zinc-700 to-zinc-950 p-2.5 shadow-2xl shadow-black/40 ring-1 ring-white/10">
        <div className="h-full overflow-hidden rounded-[37px] [&>div>div:first-child]:pt-8">
          <Chat key={s.id} msgs={s.msgs.slice(0, n)} ig={s.ig} name={s.name} sub={s.sub} initials={s.initials} botRight={false} labels typing={typing} />
        </div>
      </div>
      <p className="min-h-8 max-w-[320px] text-center text-xs text-muted-foreground" aria-live="polite">{s.caption} <span className="opacity-70">Conversación de ejemplo.</span></p>
    </div>
  )
}
