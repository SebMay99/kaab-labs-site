import type { Msg } from '@/components/chat'

// Sample data for the demo. Everything here is invented.

export type Tone = 'brand' | 'success' | 'info' | 'destructive' | 'outline'

export const THREADS: { id: string; name: string; channel: 'WhatsApp' | 'Instagram'; ago: string; last: string; tone: Tone; state: string }[] = [
  { id: 'rp', name: 'Ricardo Pérez', channel: 'WhatsApp', ago: '14 min', last: '¿Me puede atender alguien? Es sobre la factura', tone: 'destructive', state: 'Esperando persona' },
  { id: 'mo', name: 'Mariana Ortega', channel: 'WhatsApp', ago: '2 h', last: 'Perfecto, gracias', tone: 'brand', state: 'Pendiente 17:00' },
  { id: 'ap', name: '@arq.paulina', channel: 'Instagram', ago: '4 h', last: '¿Tienen impermeabilizante de 19 L?', tone: 'success', state: 'Asistente' },
  { id: 'tv', name: 'Talleres Vega', channel: 'WhatsApp', ago: '3 h', last: 'Va, el miércoles a las 10', tone: 'success', state: 'Asistente' },
  { id: 'sl', name: 'Sofía Lara', channel: 'WhatsApp', ago: 'ayer', last: 'Gracias, paso el jueves', tone: 'outline', state: 'Cerrado' },
]

const m = (from: 'c' | 'b', text: string, time: string): Msg => ({ from, text, time })

export const CONVOS: Record<string, Msg[]> = {
  rp: [m('c', 'Hola, compré la semana pasada y no me llegó la factura', '13:52'), m('b', 'Hola Ricardo. Veo tu compra del 15 de diciembre por $12,150.00. Para la factura necesito tu RFC y uso de CFDI, o si prefieres te paso con alguien del equipo.', '13:52'), m('c', '¿Me puede atender alguien? Es sobre la factura', '13:58'), m('b', 'Claro, ya le avisé al equipo. Te contestan en un momento.', '13:58')],
  mo: [m('c', 'Hola, ¿cuánto me salen 12 bultos de cemento y 4 varillas de 3/8?', '11:41'), m('b', 'Hola Mariana. Te paso la cotización:\n12 × Cemento gris 50 kg  $3,240.00\n4 × Varilla 3/8"  $960.00\nIVA  $672.00\nTotal  $4,872.00', '11:42'), m('c', '¿Y si me llevo 40 bultos?', '11:44'), m('b', 'Para más de 30 bultos aplica precio de mayoreo. Le pido al encargado que te confirme hoy antes de las 5.', '11:44'), m('c', 'Perfecto, gracias', '11:45')],
  ap: [m('c', '¿Tienen impermeabilizante de 19 L?', '09:20'), m('b', 'Sí. Impermeabilizante acrílico 5 años, cubeta de 19 L, $1,890.00. Hay 14 en existencia. ¿Te lo aparto?', '09:20')],
  tv: [m('c', '¿Me pueden entregar el pedido el miércoles?', '10:02'), m('b', 'Sí, el miércoles 22 tengo entrega a las 10:00 o a las 13:00. ¿Cuál te acomoda?', '10:02'), m('c', 'Va, el miércoles a las 10', '10:05'), m('b', 'Listo, quedó tu entrega el miércoles 22 a las 10:00. Un día antes te confirmo.', '10:05')],
  sl: [m('c', '¿A qué hora cierran el jueves?', '18:02'), m('b', 'El jueves abrimos de 8:00 a 19:00.', '18:02'), m('c', 'Gracias, paso el jueves', '18:10')],
}

export const IG_MARIANA: Msg[] = [m('c', '¿Hacen entregas en Coyoacán?', '18 dic'), m('b', 'Sí, entregamos en Coyoacán de lunes a sábado. El envío es gratis en compras desde $3,000.', '18 dic')]

export const CLIENTS: { name: string; channel: string; tone: Tone; stage: string; last: string; value: string; tag?: string }[] = [
  { name: 'Mariana Ortega', channel: 'WhatsApp · Instagram', tone: 'brand', stage: 'Cotizado', last: 'Hoy 11:45', value: '$12,340', tag: 'mayoreo' },
  { name: 'Ricardo Pérez', channel: 'WhatsApp', tone: 'destructive', stage: 'Espera persona', last: 'Hoy 13:58', value: '$12,150', tag: 'requiere factura' },
  { name: '@arq.paulina', channel: 'Instagram', tone: 'info', stage: 'Nuevo', last: 'Hoy 09:20', value: '—', tag: 'anuncio' },
  { name: 'Talleres Vega', channel: 'WhatsApp', tone: 'success', stage: 'Agendado', last: 'Hoy 10:05', value: '$8,420', tag: 'entrega' },
  { name: 'Constructora Alba', channel: 'WhatsApp', tone: 'outline', stage: 'Interesado', last: 'Ayer', value: '$31,800', tag: 'mayoreo' },
  { name: 'Sofía Lara', channel: 'WhatsApp', tone: 'success', stage: 'Agendado', last: 'Ayer', value: '$1,260' },
  { name: 'Obras Delta', channel: 'WhatsApp', tone: 'success', stage: 'Cliente', last: 'Lun', value: '$38,900', tag: 'mayoreo' },
  { name: 'Carmen Ruiz', channel: 'Instagram', tone: 'outline', stage: 'Interesado', last: 'Lun', value: '—', tag: 'impermeabilizante' },
  { name: 'Jorge Medina', channel: 'WhatsApp', tone: 'info', stage: 'Nuevo', last: 'Hace 12 min', value: '—' },
  { name: 'Luis Herrera', channel: 'WhatsApp', tone: 'info', stage: 'Nuevo', last: 'Ayer', value: '—' },
]
