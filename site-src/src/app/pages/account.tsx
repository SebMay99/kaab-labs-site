import { DownloadIcon, PlusIcon, ShieldCheckIcon, MessageCircleIcon, InstagramIcon, FacebookIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableRow, TableCell } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Page, Panel, Kpi, Status, Lines, Row, Text, Initials } from '../kit'

export function Factura() {
  return (
    <Page title="Mi factura" desc="Lo que llevas este mes, al día. Pagas una base fija con conversaciones incluidas, y solo lo extra si creces."
      actions={<><Button variant="outline">Datos de facturación</Button><Button>Método de pago</Button></>}>
      <div className="grid gap-4 sm:grid-cols-3">
        <Kpi label="Total del mes hasta hoy" value="$2,632.30" foot="Más IVA · corte el 31 de diciembre" />
        <Kpi label="Conversaciones" value={<>225 <span className="text-base font-normal text-muted-foreground">/ 400</span></>} foot={<Progress value={56} className="mt-1" />} />
        <Kpi label="Proyección al cierre" value="~357" foot="Dentro de lo incluido" />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
        <Panel title="Diciembre 2026" action={<Badge variant="outline">Cifras de ejemplo</Badge>} flush>
          <Table>
            <TableBody>
              {[['Plan base', 'Incluye 400 conversaciones', '$2,490.00'], ['Conversaciones extra', '0 de $3.00 c/u', '$0.00'], ['Uso de inteligencia artificial', 'Gemini, según consumo', '$142.30'], ['Campaña promo_mayoreo_enero', 'Pendiente de enviar', '—']].map(([a, b, c]) => (
                <TableRow key={a}><TableCell className="pl-5"><div className="font-medium">{a}</div><div className="text-[13px] text-muted-foreground">{b}</div></TableCell><TableCell className="num pr-5 text-right">{c}</TableCell></TableRow>
              ))}
              <TableRow className="bg-muted/40 hover:bg-muted/40"><TableCell className="pl-5 font-semibold">Total sin IVA</TableCell><TableCell className="num pr-5 text-right text-base font-semibold">$2,632.30</TableCell></TableRow>
            </TableBody>
          </Table>
        </Panel>
        <Panel title="Facturas anteriores" flush>
          <Table>
            <TableBody>
              {[['Noviembre 2026', '$2,611.80'], ['Octubre 2026', '$2,576.40'], ['Septiembre 2026', '$2,490.00']].map(([a, b]) => (
                <TableRow key={a}><TableCell className="pl-5">{a}</TableCell><TableCell className="num text-right">{b}</TableCell><TableCell><Status tone="success">Pagada</Status></TableCell><TableCell className="pr-3 text-right"><Button variant="ghost" size="sm"><DownloadIcon />PDF</Button></TableCell></TableRow>
              ))}
            </TableBody>
          </Table>
        </Panel>
      </div>
    </Page>
  )
}

function Setting({ id, title, desc, on = true, control }: { id: string; title: string; desc: string; on?: boolean; control?: React.ReactNode }) {
  return (
    <Row className="items-start sm:items-center">
      <Label htmlFor={id} className="block flex-1 font-normal"><Text title={title} sub={desc} /></Label>
      {control ?? <Switch id={id} defaultChecked={on} />}
    </Row>
  )
}

export function Configuracion() {
  return (
    <Page title="Configuración" desc="Cómo se comporta el asistente y a quién avisa. Los flujos de conversación los ajusta el equipo de Kaab contigo."
      actions={<Button>Guardar cambios</Button>}>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Canales" flush>
          <Lines>
            <Row><span className="grid size-9 place-items-center rounded-lg bg-[#25d366]/15 text-[#1fa855] dark:text-[#25d366]"><MessageCircleIcon className="size-4" /></span><Text title="WhatsApp" sub={<span className="num">+52 55 1234 0000 · número verificado</span>} /><Status tone="success">Conectado</Status></Row>
            <Row><span className="grid size-9 place-items-center rounded-lg bg-[#e1306c]/15 text-[#e1306c]"><InstagramIcon className="size-4" /></span><Text title="Instagram" sub="@ferreterialuna" /><Status tone="success">Conectado</Status></Row>
            <Row><span className="grid size-9 place-items-center rounded-lg border bg-muted/50"><FacebookIcon className="size-4" /></span><Text title="Messenger" sub="Página de Facebook" /><Button variant="outline" size="sm">Conectar</Button></Row>
          </Lines>
        </Panel>
        <Panel title="Asistente" flush>
          <Lines>
            <Setting id="s1" title="Contestar fuera de horario" desc="Agenda y cotiza aunque la tienda esté cerrada." />
            <Setting id="s2" title="Pausa cuando tú contestas" desc="Se calla en ese chat durante 12 horas o hasta que se lo devuelvas." />
            <Setting id="s3" title="Recordatorio un día antes" desc="Para entregas y citas agendadas." />
            <Setting id="tono" title="Tono" desc="Cómo le habla a tus clientes." control={
              <Select defaultValue="tu"><SelectTrigger id="tono" className="w-40"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="tu">Cercano, de tú</SelectItem><SelectItem value="usted">Formal, de usted</SelectItem></SelectContent></Select>} />
          </Lines>
        </Panel>
        <Panel title="Avisos al dueño" flush>
          <Lines>
            <Setting id="s4" title="Cuando alguien pide una persona" desc="Te escribe a tu WhatsApp personal." />
            <Setting id="s5" title="Reporte diario a las 20:00" desc="Resumen de conversaciones, citas y pendientes." />
            <Setting id="s6" title="Cotizaciones mayores a $20,000" desc="Para que les des seguimiento tú." on={false} />
          </Lines>
        </Panel>
        <Panel title="Equipo" action={<Button variant="ghost" size="sm"><PlusIcon />Invitar</Button>} flush>
          <Lines>
            <Row><Initials name="Luna Martínez" className="bg-primary text-primary-foreground border-transparent" /><Text title="Luna Martínez" sub="Dueña · ve todo" /><Badge variant="brand">Admin</Badge></Row>
            <Row><Initials name="Javier Ríos" /><Text title="Javier Ríos" sub="Mostrador · bandeja y agenda" /><Badge variant="outline">Equipo</Badge></Row>
          </Lines>
        </Panel>
        <Panel title={<><ShieldCheckIcon className="size-4 text-success" />Protección de datos</>} className="lg:col-span-2" flush>
          <Lines>
            <Setting id="filtro" title="Filtro de datos sensibles" desc="Antes de que un mensaje llegue a la inteligencia artificial, se quitan datos personales sensibles. En consultorios el filtro es estricto y nunca se procesan datos de salud." control={
              <Select defaultValue="ligero"><SelectTrigger id="filtro" className="w-44"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="ligero">Ligero (comercio)</SelectItem><SelectItem value="estricto">Estricto (salud)</SelectItem></SelectContent></Select>} />
            <Setting id="s7" title="Borrar audios después de transcribir" desc="Las notas de voz se transcriben y se eliminan." />
          </Lines>
        </Panel>
      </div>
    </Page>
  )
}
