import { useEffect, useRef, useState } from 'react'
import { Chat, type Msg } from '@/components/chat'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const SCRIPTS: Record<'wa' | 'ig', { name: string; sub: string; initials: string; msgs: Msg[] }> = {
  wa: {
    name: 'Consultorio Dra. Pérez', sub: 'en línea', initials: 'CP',
    msgs: [
      { from: 'c', text: 'Hola, ¿tienen cita para mañana en la tarde?', time: '21:42' },
      { from: 'b', text: '¡Hola! Soy el asistente del consultorio. Mañana martes tengo estos horarios libres:', time: '21:42', slots: ['16:00', '17:00', '18:30'] },
      { from: 'c', text: 'A las 5, por favor. ¿Cuánto cuesta la consulta?', time: '21:43' },
      { from: 'b', text: 'Listo, quedó tu cita el martes 22 a las 17:00. La consulta general cuesta $600. Un día antes te mando recordatorio.', time: '21:43' },
      { from: 'c', text: '¿Puedo hablar con la doctora?', time: '21:44' },
      { from: 'b', text: 'Claro, ya le avisé. Te contesta en cuanto pueda.', time: '21:44' },
    ],
  },
  ig: {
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
}

export function PhoneDemo() {
  const [app, setApp] = useState<'wa' | 'ig'>('wa')
  const [n, setN] = useState(0)
  const [typing, setTyping] = useState(false)
  const timer = useRef<number>(0)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const s = SCRIPTS[app].msgs
    if (reduce) { setN(s.length); return }
    if (n >= s.length) { timer.current = window.setTimeout(() => { setApp(app === 'wa' ? 'ig' : 'wa'); setN(0) }, 3200); return () => clearTimeout(timer.current) }
    if (s[n].from === 'b') {
      setTyping(true)
      timer.current = window.setTimeout(() => { setTyping(false); setN(n + 1) }, n === 0 ? 600 : 1500)
    } else {
      timer.current = window.setTimeout(() => setN(n + 1), n === 0 ? 400 : 1100)
    }
    return () => clearTimeout(timer.current)
  }, [app, n, reduce])

  const s = SCRIPTS[app]
  return (
    <div className="relative flex flex-col items-center gap-4">
      <ToggleGroup type="single" value={app} onValueChange={(v) => { if (v) { setApp(v as 'wa' | 'ig'); setN(0); setTyping(false) } }} className="rounded-lg border bg-card/80 p-1 backdrop-blur" aria-label="App del teléfono">
        <ToggleGroupItem value="wa">WhatsApp</ToggleGroupItem>
        <ToggleGroupItem value="ig">Instagram</ToggleGroupItem>
      </ToggleGroup>
      <div className="h-[600px] w-[min(320px,100%)] rounded-[46px] bg-gradient-to-b from-zinc-700 to-zinc-950 p-2.5 shadow-2xl shadow-black/40 ring-1 ring-white/10">
        <div className="h-full overflow-hidden rounded-[37px] [&>div>div:first-child]:pt-8">
          <Chat msgs={s.msgs.slice(0, n)} ig={app === 'ig'} name={s.name} sub={s.sub} initials={s.initials} botRight={false} typing={typing} />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Conversaciones de ejemplo. El asistente contesta solo.</p>
    </div>
  )
}
