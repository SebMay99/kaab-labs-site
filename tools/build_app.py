"""Builds the CRM demo pages in app/ from one shared shell.

Run from the repository root:  python3 tools/build_app.py
Each page is a function that returns the HTML of its main area.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "app"

ICON = {
    "home": '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    "inbox": '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    "funnel": '<path d="M3 4h18l-7 8.5V19l-4 2v-8.5z"/>',
    "check": '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    "cal": '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    "box": '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12"/>',
    "book": '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/>',
    "receipt": '<path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 1 .7V2l-1 .7-3-2-3 2-3-2-3 2-3-2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    "gear": '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68 1.65 1.65 0 0 0 10 3.17V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    "search": '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    "moon": '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    "menu": '<path d="M4 6h16M4 12h16M4 18h16"/>',
    "plus": '<path d="M12 5v14M5 12h14"/>',
    "send": '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    "down": '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    "up": '<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',
    "bolt": '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    "shield": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    "msg": '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"/>',
    "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "link": '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
}


def ic(name, cls=""):
    return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICON[name]}</svg>'


LOGO = '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 2l10.4 6v12L14 26 3.6 20V8z" fill="currentColor"/><path d="M14 9.2l4.6 2.6v5.4L14 19.8l-4.6-2.6v-5.4z" fill="#f5b83d"/></svg>'

NAV = [
    ("Operación", [
        ("resumen", "Resumen", "home", None),
        ("bandeja", "Bandeja en vivo", "inbox", "2"),
        ("clientes", "Clientes", "users", None),
        ("embudo", "Embudo", "funnel", None),
        ("pendientes", "Pendientes", "check", "3"),
        ("agenda", "Agenda", "cal", None),
    ]),
    ("Tu negocio", [
        ("catalogo", "Catálogo", "box", None),
        ("informacion", "Información", "book", None),
    ]),
    ("Cuenta", [
        ("factura", "Mi factura", "receipt", None),
        ("configuracion", "Configuración", "gear", None),
    ]),
]

HEAD = """<!doctype html>
<html lang="es-MX" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>{title} · Kaab</title>
<script>try{{var t=localStorage.getItem('kaab-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.setAttribute('data-theme',t)}}catch(e){{}}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/kaab.css">
<link rel="stylesheet" href="../assets/app.css">
</head>
<body>
"""


def shell(slug, title, crumbs, actions, body):
    nav = []
    for group, items in NAV:
        nav.append(f'<div class="nav-g">{group}</div>')
        for s, label, icon, count in items:
            cur = ' aria-current="page"' if s == slug or (slug == "cliente" and s == "clientes") else ""
            badge = f'<span class="count">{count}</span>' if count else ""
            nav.append(f'<a href="{s}.html"{cur}>{ic(icon)}<span>{label}</span>{badge}</a>')
    crumb_html = " <span aria-hidden=\"true\">/</span> ".join(
        f'<a href="{href}">{text}</a>' if href else f"<b>{text}</b>" for text, href in crumbs
    )
    return HEAD.format(title=title) + f"""<div class="app">
<aside class="side" aria-label="Menú">
<a class="brand" href="../index.html">{LOGO}Kaab</a>
<div class="biz"><span class="avatar acc">FL</span><span><b>Ferretería Luna</b><small>Plan base · CDMX</small></span></div>
<div class="search" role="search">{ic("search")}<span>Buscar</span><kbd>⌘K</kbd></div>
<nav class="nav" aria-label="Secciones">
{''.join(nav)}
</nav>
<div class="side-foot">
<div class="plan"><div class="row"><span>Conversaciones del mes</span><b class="num">225 / 400</b></div><div class="meter"><span style="width:56%"></span></div></div>
<div class="row"><span>Modo de color</span><button class="icon-btn" type="button" data-theme-toggle>{ic("moon")}</button></div>
</div>
</aside>
<button class="scrim" type="button" data-menu aria-label="Cerrar menú"></button>
<div class="main">
<div class="draft">Demo con datos de ejemplo · borrador privado de Kaab Labs</div>
<header class="top">
<button class="icon-btn menu-btn" type="button" data-menu aria-label="Abrir menú">{ic("menu")}</button>
<div class="crumb">{crumb_html}</div>
<div class="actions">{actions}</div>
</header>
<main class="page" id="main">
{body}
</main>
</div>
</div>
<script src="../assets/kaab.js"></script>
</body>
</html>
"""


def btn(label, icon=None, pri=False):
    return f'<button type="button" class="btn{" pri" if pri else ""}">{ic(icon) if icon else ""}{label}</button>'


def page_h(h, p):
    return f'<div class="page-h"><div><h1>{h}</h1><p>{p}</p></div></div>'


# Pages --------------------------------------------------------------------

def resumen():
    days = [34, 41, 29, 52, 47, 38, 22, 45, 58, 51, 63, 49, 40, 27, 55, 61, 57, 66, 59, 44, 31, 62, 70, 64, 68, 58, 47, 36, 66, 72]
    top = max(days)
    bars = "".join(f'<span class="{"lo" if i < 23 else ""}" style="height:{round(v / top * 100)}%" title="{v} mensajes"></span>' for i, v in enumerate(days))
    kpis = [
        ("Conversaciones del mes", '225 <span class="faint" style="font-size:15px">/ 400</span>', '<div class="meter" style="margin-top:6px"><span style="width:56%"></span></div>'),
        ("Resueltas sin una persona", "83%", '<span class="delta"><span style="color:var(--ok)">+4 pts</span> vs. noviembre</span>'),
        ("Respuesta típica", "3.4 s", '<span class="delta">95% en menos de 5.3 s</span>'),
        ("Cotizado este mes", "$86,400", '<span class="delta">19 cotizaciones abiertas</span>'),
    ]
    kpi_html = "".join(f'<div class="card kpi"><span class="label">{l}</span><span class="value num">{v}</span>{d}</div>' for l, v, d in kpis)
    attn = [
        ("bad", "Esperando a una persona", "Ricardo Pérez pidió hablar con alguien hace 14 min", "bandeja.html", "Abrir chat"),
        ("acc", "Precio de mayoreo por confirmar", "Mariana Ortega · 40 bultos · hoy 17:00", "cliente.html", "Ver ficha"),
        ("info", "3 preguntas sin respuesta", "El asistente no supo contestar sobre facturación", "informacion.html", "Responder"),
    ]
    attn_html = "".join(f'<li><span class="pill {c}"><span class="dot"></span></span><div class="grow"><div class="title">{t}</div><div class="sub">{s}</div></div><a class="btn" href="{h}">{b}</a></li>' for c, t, s, h, b in attn)
    feed = [
        ("Cotización enviada a Mariana Ortega", "Hace 2 h · $4,872.00 · asistente"),
        ("Entrega agendada con Talleres Vega", "Hace 3 h · mié 22, 10:00 · asistente"),
        ("Nuevo contacto por Instagram: @arq.paulina", "Hace 4 h · anuncio de impermeabilizantes"),
        ("Tomaste el chat de Sofía Lara", "Ayer 18:12 · desde WhatsApp Business"),
    ]
    feed_html = "".join(f'<li class="{"on" if i == 0 else ""}"><div class="title">{t}</div><div class="sub">{s}</div></li>' for i, (t, s) in enumerate(feed))
    body = page_h("Buenas tardes, Luna", "Esto pasó con tus clientes en los últimos 30 días. El asistente atendió solo la mayor parte; abajo está lo que necesita de ti.")
    body += f'<div class="grid g4">{kpi_html}</div>'
    body += f"""<div class="grid split">
<section class="card"><div class="card-h"><h2>Mensajes por día</h2><div class="seg" data-group><button type="button" aria-pressed="false">7 días</button><button type="button" aria-pressed="true">30 días</button></div></div>
<div class="card-b"><div class="bars" role="img" aria-label="Mensajes por día en los últimos 30 días, entre 22 y 72 por día">{bars}</div><div class="axis"><span>22 nov</span><span>6 dic</span><span>Hoy</span></div>
<div style="margin-top:18px"><div class="split-bar"><span style="width:78%;background:var(--ok)"></span><span style="width:22%;background:#c13584"></span></div>
<div class="legend"><span><i style="background:var(--ok)"></i>WhatsApp 78%</span><span><i style="background:#c13584"></i>Instagram 22%</span></div></div></div></section>
<section class="card"><div class="card-h"><h2>Necesita tu atención</h2><span class="pill bad">3</span></div><ul class="list">{attn_html}</ul></section>
</div>
<div class="grid split-r">
<section class="card"><div class="card-h"><h2>Actividad reciente</h2></div><div class="card-b"><ul class="tl">{feed_html}</ul></div></section>
<section class="card"><div class="card-h"><h2>Del mensaje a la venta</h2><a class="btn ghost" href="embudo.html">Ver embudo</a></div>
<div class="card-b" style="display:grid;gap:14px">
{''.join(f'<div><div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:6px"><span class="mute">{l}</span><span class="num">{n}</span></div><div class="meter"><span style="width:{w}%"></span></div></div>' for l, n, w in [("Te escribieron", 116, 100), ("Pidieron precio", 54, 47), ("Agendaron entrega o visita", 31, 27), ("Compraron", 18, 16)])}
</div></section>
</div>"""
    return shell("resumen", "Resumen", [("Ferretería Luna", None)], btn("Exportar", "down") + btn("Pedir reporte", "send", True), body)


THREADS = [
    ("rp", "Ricardo Pérez", "WhatsApp", "14 min", "¿Me puede atender alguien? Es sobre la factura", "bad", "Esperando persona"),
    ("mo", "Mariana Ortega", "WhatsApp", "2 h", "Perfecto, gracias", "acc", "Pendiente 17:00"),
    ("ap", "@arq.paulina", "Instagram", "4 h", "¿Tienen impermeabilizante de 19 L?", "ok", "Asistente"),
    ("tv", "Talleres Vega", "WhatsApp", "3 h", "Va, el miércoles a las 10", "ok", "Asistente"),
    ("sl", "Sofía Lara", "WhatsApp", "ayer", "Gracias, paso el jueves", "", "Cerrado"),
]

CONVOS = {
    "rp": [("c", "Hola, compré la semana pasada y no me llegó la factura", "13:52"), ("b", "Hola Ricardo. Veo tu compra del 15 de diciembre por $12,150.00. Para la factura necesito tu RFC y uso de CFDI, o si prefieres te paso con alguien del equipo.", "13:52"), ("c", "¿Me puede atender alguien? Es sobre la factura", "13:58"), ("b", "Claro, ya le avisé al equipo. Te contestan en un momento.", "13:58")],
    "mo": [("c", "Hola, ¿cuánto me salen 12 bultos de cemento y 4 varillas de 3/8?", "11:41"), ("b", "Hola Mariana. Te paso la cotización:\n12 × Cemento gris 50 kg  $3,240.00\n4 × Varilla 3/8\"  $960.00\nIVA  $672.00\nTotal  $4,872.00", "11:42"), ("c", "¿Y si me llevo 40 bultos?", "11:44"), ("b", "Para más de 30 bultos aplica precio de mayoreo. Le pido al encargado que te confirme hoy antes de las 5.", "11:44"), ("c", "Perfecto, gracias", "11:45")],
    "ap": [("c", "¿Tienen impermeabilizante de 19 L?", "09:20"), ("b", "Sí. Impermeabilizante acrílico 5 años, cubeta de 19 L, $1,890.00. Hay 14 en existencia. ¿Te lo aparto?", "09:20")],
    "tv": [("c", "¿Me pueden entregar el pedido el miércoles?", "10:02"), ("b", "Sí, el miércoles 22 tengo entrega a las 10:00 o a las 13:00. ¿Cuál te acomoda?", "10:02"), ("c", "Va, el miércoles a las 10", "10:05"), ("b", "Listo, quedó tu entrega el miércoles 22 a las 10:00. Un día antes te confirmo.", "10:05")],
    "sl": [("c", "¿A qué hora cierran el jueves?", "18:02"), ("b", "El jueves abrimos de 8:00 a 19:00.", "18:02"), ("c", "Gracias, paso el jueves", "18:10")],
}


def chat_html(msgs, ig=False, name="", sub="", av="", bot_right=True):
    """Chat bubbles. bot_right=True is the business view; False is the customer's phone."""
    out = []
    for who, text, time in msgs:
        mine = (who == "b") == bot_right
        tag = '<span class="who">Asistente</span>' if who == "b" and bot_right else ""
        out.append(f'<div class="bub{" me" if mine else ""}">{tag}{text}<span class="t">{time}</span></div>')
    bar = f'<div class="bar"><span class="avatar">{av}</span><div><b>{name}</b><small>{sub}</small></div></div>' if name else ""
    return f'<div class="chat{" ig" if ig else ""}">{bar}<div class="msgs">{"".join(out)}</div></div>'


def bandeja():
    items = "".join(
        f'<button type="button" class="thread-i" data-thread="{k}" aria-current="{"true" if i == 0 else "false"}"><span class="avatar">{"".join(w[0] for w in n.replace("@", "").split()[:2]).upper()}</span><span class="grow"><span class="row"><b>{n}</b><span class="faint num" style="font-size:12px">{t}</span></span><p>{ch} · {last}</p>{f"<span class=\"pill {c}\"><span class=\"dot\"></span>{st}</span>" if c else f"<span class=\"pill\">{st}</span>"}</span></button>'
        for i, (k, n, ch, t, last, c, st) in enumerate(THREADS)
    )
    convos = ""
    for i, (k, n, ch, t, last, c, st) in enumerate(THREADS):
        state = (
            f'<div class="state">{ic("bolt")}<span>Pidió una persona. El asistente esperará a que contestes.</span><button class="btn" type="button">Tomar el chat</button></div>'
            if c == "bad"
            else f'<div class="state" style="background:var(--panel-2);color:var(--mute)">{ic("bolt")}<span>El asistente está atendiendo este chat.</span><button class="btn" type="button">Tomar el chat</button></div>'
        )
        convos += f'<div class="convo" data-convo="{k}"{" hidden" if i else ""}>{state}{chat_html(CONVOS[k], ig=ch == "Instagram", name=n, sub=ch, av="".join(w[0] for w in n.replace("@", "").split()[:2]).upper())}<form class="reply" onsubmit="event.preventDefault()"><label class="sr" for="r-{k}">Responder</label><input class="input" id="r-{k}" placeholder="Escribe para tomar el chat…"><button class="btn pri" type="submit">{ic("send")}<span class="sr">Enviar</span></button></form></div>'
    body = page_h("Bandeja en vivo", "Todas las conversaciones de WhatsApp e Instagram. Cuando tú contestas, aquí o desde WhatsApp Business, el asistente se pausa en ese chat.")
    body += f"""<div class="toolbar"><div class="chips" data-group><button type="button" class="chip" aria-pressed="true">Todas <span class="num">5</span></button><button type="button" class="chip" aria-pressed="false">Esperando persona <span class="num">1</span></button><button type="button" class="chip" aria-pressed="false">Asistente <span class="num">3</span></button><button type="button" class="chip" aria-pressed="false">Cerradas</button></div></div>
<section class="card inbox"><div class="threads" aria-label="Conversaciones">{items}</div>{convos}
<aside class="aside" aria-label="Contacto"><div style="display:flex;gap:12px;align-items:center"><span class="avatar lg">RP</span><div><b style="font-size:15px">Ricardo Pérez</b><div class="faint" style="font-size:13px">+52 55 8765 4321</div></div></div>
<dl class="kv"><dt>Etapa</dt><dd><span class="pill acc">Cotizado</span></dd><dt>Compras</dt><dd class="num">1</dd><dt>Valor</dt><dd class="num">$12,150</dd><dt>Canal</dt><dd>WhatsApp</dd></dl>
<div class="chips"><span class="pill">obra</span><span class="pill">requiere factura</span></div>
<a class="btn" href="cliente.html">Abrir ficha</a></aside></section>"""
    return shell("bandeja", "Bandeja en vivo", [("Ferretería Luna", "resumen.html"), ("Bandeja en vivo", None)], btn("Plantillas", "msg"), body)


CLIENTS = [
    ("Mariana Ortega", "MO", "WhatsApp · Instagram", ("acc", "Cotizado"), "Hoy 11:45", "$12,340", "mayoreo"),
    ("Ricardo Pérez", "RP", "WhatsApp", ("bad", "Espera persona"), "Hoy 13:58", "$12,150", "requiere factura"),
    ("@arq.paulina", "AP", "Instagram", ("info", "Nuevo"), "Hoy 09:20", "—", "anuncio"),
    ("Talleres Vega", "TV", "WhatsApp", ("ok", "Agendado"), "Hoy 10:05", "$8,420", "entrega"),
    ("Constructora Alba", "CA", "WhatsApp", ("", "Interesado"), "Ayer", "$31,800", "mayoreo"),
    ("Sofía Lara", "SL", "WhatsApp", ("ok", "Agendado"), "Ayer", "$1,260", ""),
    ("Obras Delta", "OD", "WhatsApp", ("ok", "Cliente"), "Lun", "$38,900", "mayoreo"),
    ("Carmen Ruiz", "CR", "Instagram", ("", "Interesado"), "Lun", "—", "impermeabilizante"),
    ("Jorge Medina", "JM", "WhatsApp", ("info", "Nuevo"), "Hace 12 min", "—", ""),
    ("Luis Herrera", "LH", "WhatsApp", ("info", "Nuevo"), "Ayer", "—", ""),
]


def clientes():
    rows = "".join(
        f'<tr><td><div style="display:flex;gap:10px;align-items:center"><span class="avatar">{a}</span><a class="row-link" href="cliente.html">{n}</a></div></td><td class="mute">{ch}</td><td><span class="pill {c}">{st}</span></td><td class="mute">{last}</td><td class="r num">{v}</td><td>{f"<span class=\"pill\">{tag}</span>" if tag else ""}</td></tr>'
        for n, a, ch, (c, st), last, v, tag in CLIENTS
    )
    body = page_h("Clientes", "Cada persona que escribe queda aquí sola, con su canal, su etapa y lo que ha cotizado. El asistente la mueve de etapa cuando cotiza o agenda.")
    body += f"""<div class="toolbar"><label class="sr" for="q">Buscar cliente</label><input class="input" id="q" placeholder="Buscar por nombre, teléfono o etiqueta"><div class="chips" data-group><button type="button" class="chip" aria-pressed="true">Todos <span class="num">116</span></button><button type="button" class="chip" aria-pressed="false">Nuevos <span class="num">48</span></button><button type="button" class="chip" aria-pressed="false">Cotizados <span class="num">19</span></button><button type="button" class="chip" aria-pressed="false">Mayoreo <span class="num">12</span></button></div></div>
<section class="card"><div class="scroll"><table class="tbl"><thead><tr><th>Cliente</th><th>Canal</th><th>Etapa</th><th>Último mensaje</th><th class="r">Cotizado</th><th>Etiqueta</th></tr></thead><tbody>{rows}</tbody></table></div>
<div class="card-b" style="border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><span class="sample">10 de 116 clientes</span><div style="display:flex;gap:8px"><button class="btn" type="button">Anterior</button><button class="btn" type="button">Siguiente</button></div></div></section>"""
    return shell("clientes", "Clientes", [("Ferretería Luna", "resumen.html"), ("Clientes", None)], btn("Exportar a Excel", "down") + btn("Nuevo cliente", "plus", True), body)


def cliente():
    wa = CONVOS["mo"]
    steps = "".join(f'<li class="{c}">{t}</li>' for t, c in [("Nuevo", "done"), ("Interesado", "done"), ("Cotizado", "cur"), ("Agendado", ""), ("Cliente", "")])
    hist = [
        ("Cotización enviada", "$4,872.00", "Hoy 11:42 · Asistente · 12 bultos de cemento, 4 varillas 3/8\", IVA incluido"),
        ("Etiqueta agregada: mayoreo", "", "Hoy 11:40 · Asistente"),
        ("Escribió por Instagram", "", "18 dic · Preguntó si hacen entregas en Coyoacán"),
        ("Primer mensaje por WhatsApp", "", "2 dic · Llegó por un anuncio en Facebook"),
    ]
    hist_html = "".join(f'<li class="{"on" if i == 0 else ""}"><div class="title"><span>{t}</span><span class="num">{v}</span></div><div class="sub">{s}</div></li>' for i, (t, v, s) in enumerate(hist))
    ig_msgs = [("c", "¿Hacen entregas en Coyoacán?", "18 dic"), ("b", "Sí, entregamos en Coyoacán de lunes a sábado. El envío es gratis en compras desde $3,000.", "18 dic")]
    body = f"""<div class="page-h"><div style="display:flex;gap:16px;align-items:center"><span class="avatar lg acc">MO</span><div><h1>Mariana Ortega</h1><p class="num" style="margin-top:4px">+52 55 1234 5678 · WhatsApp e Instagram · cliente desde el 2 dic</p></div></div></div>
<section class="card card-b" style="display:grid;gap:14px"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><span style="font-size:13px;font-weight:500" class="mute">Etapa</span><span class="faint" style="font-size:13px">El asistente la movió a Cotizado hoy a las 11:42</span></div><ol class="steps">{steps}</ol></section>
<div class="grid split-r">
<section class="card card-b" data-scope style="display:grid;gap:14px;align-content:start"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><h2 style="font-size:15px">Conversación</h2><div class="seg" data-group><button type="button" aria-pressed="true" data-show="wa">WhatsApp</button><button type="button" aria-pressed="false" data-show="ig">Instagram</button></div></div>
<div class="phone-sm" data-pane="wa">{chat_html(wa, name="Ferretería Luna", sub="Cuenta de empresa", av="FL", bot_right=False)}</div>
<div class="phone-sm" data-pane="ig" hidden>{chat_html(ig_msgs, ig=True, name="ferreterialuna", sub="Instagram", av="FL", bot_right=False)}</div>
<p class="sample" style="text-align:center">Así lo ve Mariana. El asistente contestó solo.</p></section>
<div class="grid" style="align-content:start">
<section class="card"><div class="card-h"><h2>Pendientes</h2><button class="btn ghost" type="button">{ic("plus")}Agregar</button></div><ul class="list">
<li><input class="check" type="checkbox" id="p1" aria-label="Confirmar precio de mayoreo para 40 bultos"><div class="grow"><div class="title">Confirmar precio de mayoreo para 40 bultos</div><div class="sub"><span style="color:var(--acc-text)">Hoy, 17:00</span> · lo pidió en el chat</div></div></li>
<li><input class="check" type="checkbox" id="p2" aria-label="Llamar si no confirma la entrega"><div class="grow"><div class="title">Llamar si no confirma la entrega</div><div class="sub">Jueves 23 dic</div></div></li></ul></section>
<section class="card"><div class="card-h"><h2>Historial</h2><span class="faint" style="font-size:13px">Todo lo que ha pasado con ella</span></div><div class="card-b"><ul class="tl">{hist_html}</ul></div></section>
<section class="card"><div class="card-h"><h2>Datos y etiquetas</h2></div><div class="card-b" style="display:grid;gap:16px">
<div class="chips"><span class="pill acc">mayoreo</span><span class="pill">obra en Coyoacán</span><span class="pill">paga con transferencia</span><button class="chip" type="button">{ic("plus")}Agregar</button></div>
<div class="grid g3" style="gap:12px"><div><div class="faint" style="font-size:12.5px">Cotizado</div><div class="num" style="font-size:20px;font-weight:600">$12,340</div></div><div><div class="faint" style="font-size:12.5px">Compras</div><div class="num" style="font-size:20px;font-weight:600">2</div></div><div><div class="faint" style="font-size:12.5px">RFC</div><div class="tbd" style="font-size:14px;margin-top:4px">[RFC del cliente]</div></div></div>
<div style="font-size:13.5px;padding:12px;border-radius:10px;background:var(--panel-2)">Nota interna: prefiere que le escriban por la tarde. <span class="faint">Solo la ve el negocio; el asistente nunca la lee.</span></div>
</div></section>
</div></div>"""
    return shell("cliente", "Mariana Ortega", [("Clientes", "clientes.html"), ("Mariana Ortega", None)], btn("Nuevo pendiente", "plus") + '<a class="btn pri" href="bandeja.html">Tomar el chat</a>', body)


def embudo():
    cols = [
        ("Nuevo", "48", [("Jorge Medina", "WhatsApp · hace 12 min", ""), ("@arq.paulina", "Instagram · hace 1 h", ""), ("Luis Herrera", "WhatsApp · ayer", "")], "y 45 más"),
        ("Interesado", "31", [("Carmen Ruiz", "Preguntó por impermeabilizante", ""), ("Constructora Alba", "", "mayoreo")], "y 29 más"),
        ("Cotizado", "19 · $86,400", [("Mariana Ortega", "$4,872.00", "Pendiente hoy 17:00"), ("Ricardo Pérez", "$12,150.00", "Sin respuesta hace 2 días")], "y 17 más"),
        ("Agendado", "11", [("Talleres Vega", "Entrega mié 22, 10:00", ""), ("Sofía Lara", "Recoge jue 23, 16:30", "")], "y 9 más"),
        ("Cliente", "7", [("Obras Delta", "3 compras · $38,900", "")], "y 6 más"),
    ]
    col_html = ""
    for name, n, deals, more in cols:
        d = ""
        for who, sub, extra in deals:
            tag = "a" if who == "Mariana Ortega" else "div"
            href = ' href="cliente.html"' if tag == "a" else ""
            ex = ""
            if extra == "mayoreo":
                ex = '<span class="pill acc" style="justify-self:start">mayoreo</span>'
            elif extra:
                ex = f'<small style="color:var(--acc-text)">{extra}</small>'
            d += f'<{tag} class="deal"{href}><b>{who}</b>{f"<small class=\"num\">{sub}</small>" if sub else ""}{ex}</{tag}>'
        col_html += f'<section class="col" aria-label="{name}"><div class="col-h"><span>{name}</span><span class="num">{n}</span></div>{d}<span class="more">{more}</span></section>'
    conv = [("Nuevo → Interesado", "65%", "el mismo día"), ("Interesado → Cotizado", "61%", "4 h"), ("Cotizado → Agendado", "58%", "1.5 días"), ("Agendado → Cliente", "64%", "3 días")]
    conv_rows = "".join(f'<tr><td>{a}</td><td style="width:40%"><div class="meter"><span style="width:{b}"></span></div></td><td class="r num">{b}</td><td class="r mute">{c}</td></tr>' for a, b, c in conv)
    body = page_h("Embudo", "Últimos 30 días. Las etapas avanzan solas cuando el asistente cotiza o agenda.")
    body += f'<div class="kanban">{col_html}</div>'
    body += f"""<div class="grid split">
<section class="card"><div class="card-h"><h2>De una etapa a la siguiente</h2><span class="sample">Cifras de ejemplo</span></div><div class="scroll"><table class="tbl"><thead><tr><th>Paso</th><th>Avanzan</th><th class="r">%</th><th class="r">Tiempo típico</th></tr></thead><tbody>{conv_rows}</tbody></table></div></section>
<section class="card"><div class="card-h"><h2>Nueva campaña</h2><span class="faint" style="font-size:13px">Se cobra aparte en tu factura</span></div><div class="card-b" style="display:grid;gap:14px">
<label class="field" for="c-to">Para<select class="input" id="c-to"><option>Etiqueta: mayoreo</option><option>Etapa: Cotizado</option></select></label>
<label class="field" for="c-tpl">Plantilla aprobada por Meta<select class="input" id="c-tpl"><option>promo_mayoreo_enero</option></select></label>
<div class="grid g3" style="gap:10px;padding:12px;border-radius:10px;background:var(--panel-2)"><div><div class="faint" style="font-size:12.5px">La reciben</div><div class="num" style="font-size:20px;font-weight:600">42</div></div><div><div class="faint" style="font-size:12.5px">Sin permiso</div><div class="num" style="font-size:20px;font-weight:600">9</div></div><div><div class="faint" style="font-size:12.5px">Costo estimado</div><div class="tbd num" style="font-size:16px;font-weight:600;margin-top:4px">[COSTO]</div></div></div>
<button class="btn pri" type="button">Revisar y enviar</button></div></section>
</div>"""
    return shell("embudo", "Embudo", [("Ferretería Luna", "resumen.html"), ("Embudo", None)], btn("Filtrar por etiqueta") + btn("Nueva campaña", "plus", True), body)


def pendientes():
    groups = [
        ("Hoy", [("Confirmar precio de mayoreo para 40 bultos", "Mariana Ortega · lo pidió en el chat", "17:00", "acc"), ("Contestar a Ricardo Pérez sobre su factura", "Ricardo Pérez · el asistente te pasó el chat", "Ya", "bad")]),
        ("Mañana", [("Confirmar entrega con Talleres Vega", "Talleres Vega · entrega mié 22, 10:00", "09:00", "")]),
        ("Esta semana", [("Llamar si no confirma la entrega", "Mariana Ortega", "Jue 23", ""), ("Enviar catálogo de impermeabilizantes", "Carmen Ruiz · lo pidió por Instagram", "Vie 24", "")]),
    ]
    html = ""
    n = 0
    for g, items in groups:
        li = ""
        for t, s, when, c in items:
            n += 1
            li += f'<li><input class="check" type="checkbox" aria-label="{t}"><div class="grow"><div class="title">{t}</div><div class="sub">{s}</div></div><span class="pill {c} num">{when}</span></li>'
        html += f'<section class="card"><div class="card-h"><h2>{g}</h2><span class="faint num" style="font-size:13px">{len(items)}</span></div><ul class="list">{li}</ul></section>'
    body = page_h("Pendientes", "Lo que quedó por hacer con tus clientes. El asistente crea un pendiente cuando promete algo que solo tú puedes confirmar.")
    body += '<div class="toolbar"><div class="chips" data-group><button type="button" class="chip" aria-pressed="true">Abiertos <span class="num">5</span></button><button type="button" class="chip" aria-pressed="false">Creados por el asistente <span class="num">3</span></button><button type="button" class="chip" aria-pressed="false">Hechos</button></div></div>'
    body += f'<div class="grid" style="max-width:900px">{html}</div>'
    return shell("pendientes", "Pendientes", [("Ferretería Luna", "resumen.html"), ("Pendientes", None)], btn("Nuevo pendiente", "plus", True), body)


def agenda():
    days = [
        ("Lun", "21", True, [("09:00", "Recoge pedido", "Sofía Méndez · asistente", "")]),
        ("Mar", "22", False, [("10:00", "Entrega de pedido", "Talleres Vega · asistente", ""), ("13:00", "Visita a obra", "Constructora Alba · panel", "")]),
        ("Mié", "23", False, [("16:30", "Recoge pedido", "Sofía Lara · asistente", "")]),
        ("Jue", "24", False, [("Todo el día", "Cerrado por Nochebuena", "Bloqueado en el panel", "blk")]),
        ("Vie", "25", False, [("Todo el día", "Cerrado por Navidad", "Bloqueado en el panel", "blk")]),
        ("Sáb", "26", False, [("11:00", "Entrega en Coyoacán", "Mariana Ortega · por confirmar", "")]),
    ]
    week = "".join(
        f'<div class="day{" today" if today else ""}"><div class="day-h">{d}<b>{n}</b></div>{"".join(f"<div class=\"ev {c}\"><small class=\"num\">{t}</small><b>{title}</b><small>{s}</small></div>" for t, title, s, c in evs) or "<span class=\"more\">Sin citas</span>"}</div>'
        for d, n, today, evs in days
    )
    cals = [("Google Calendar", "Conectado · luna@ejemplo.mx", "ok"), ("Apple Calendar", "Suscrito por enlace", "ok"), ("Outlook", "Sin conectar", "")]
    cal_html = "".join(f'<li><span class="avatar">{ic("cal")}</span><div class="grow"><div class="title">{n}</div><div class="sub">{s}</div></div>{"<span class=\"pill ok\"><span class=\"dot\"></span>Activo</span>" if c else "<button class=\"btn\" type=\"button\">Conectar</button>"}</li>' for n, s, c in cals)
    body = page_h("Agenda", "Esta agenda es la fuente de verdad: el asistente solo ofrece horarios libres de aquí y nunca empalma dos citas.")
    body += f"""<div class="toolbar"><div class="seg" data-group><button type="button" aria-pressed="false">Día</button><button type="button" aria-pressed="true">Semana</button><button type="button" aria-pressed="false">Mes</button></div><span class="mute" style="font-size:14px">21 al 26 de diciembre</span></div>
<section class="card card-b"><div class="week">{week}</div></section>
<div class="grid g2">
<section class="card"><div class="card-h"><h2>Calendarios conectados</h2></div><ul class="list">{cal_html}</ul></section>
<section class="card"><div class="card-h"><h2>Horario de atención</h2><button class="btn ghost" type="button">Editar</button></div><div class="card-b"><dl class="kv"><dt>Lunes a viernes</dt><dd class="num">8:00 – 19:00</dd><dt>Sábado</dt><dd class="num">9:00 – 14:00</dd><dt>Domingo</dt><dd>Cerrado</dd><dt>Entregas</dt><dd class="num">10:00 y 13:00</dd></dl></div></section>
</div>"""
    return shell("agenda", "Agenda", [("Ferretería Luna", "resumen.html"), ("Agenda", None)], btn("Bloquear horario") + btn("Agendar", "plus", True), body)


def catalogo():
    items = [
        ("CEM-50", "Cemento gris 50 kg", "bulto", "$270.00", "$248.00", "312", True),
        ("VAR-38", "Varilla corrugada 3/8\"", "pieza", "$240.00", "$226.00", "540", True),
        ("IMP-19", "Impermeabilizante acrílico 5 años 19 L", "cubeta", "$1,890.00", "$1,760.00", "14", True),
        ("BLK-15", "Block hueco 15 × 20 × 40", "pieza", "$18.50", "$16.90", "2,400", True),
        ("ARE-M3", "Arena de río", "m³", "$650.00", "—", "Bajo pedido", True),
        ("MAL-10", "Malla electrosoldada 6-6/10-10", "rollo", "$2,340.00", "$2,190.00", "0", False),
        ("PIN-VB", "Pintura vinílica blanca 19 L", "cubeta", "$1,420.00", "$1,330.00", "22", True),
    ]
    rows = "".join(
        f'<tr><td class="num faint">{sku}</td><td style="font-weight:500">{n}</td><td class="mute">{u}</td><td class="r num">{p}</td><td class="r num">{m}</td><td class="r num">{s}</td><td>{"<span class=\"pill ok\"><span class=\"dot\"></span>Se ofrece</span>" if on else "<span class=\"pill bad\"><span class=\"dot\"></span>Agotado</span>"}</td></tr>'
        for sku, n, u, p, m, s, on in items
    )
    body = page_h("Catálogo", "El asistente cotiza solo con estos precios. El total lo calcula el sistema, nunca la inteligencia artificial, así que no inventa números.")
    body += f"""<div class="grid g3">
<div class="card kpi"><span class="label">Productos</span><span class="value num">248</span><span class="delta">7 agotados</span></div>
<div class="card kpi"><span class="label">Mayoreo</span><span class="value num">30+</span><span class="delta">piezas o bultos por producto</span></div>
<div class="card kpi"><span class="label">Última actualización</span><span class="value">Hoy</span><span class="delta">Importado de Excel, 09:12</span></div>
</div>
<div class="toolbar"><label class="sr" for="qp">Buscar producto</label><input class="input" id="qp" placeholder="Buscar producto o clave"><div class="chips" data-group><button type="button" class="chip" aria-pressed="true">Todo</button><button type="button" class="chip" aria-pressed="false">Obra negra</button><button type="button" class="chip" aria-pressed="false">Pintura</button><button type="button" class="chip" aria-pressed="false">Agotados</button></div></div>
<section class="card"><div class="scroll"><table class="tbl"><thead><tr><th>Clave</th><th>Producto</th><th>Unidad</th><th class="r">Precio</th><th class="r">Mayoreo</th><th class="r">Existencia</th><th>Estado</th></tr></thead><tbody>{rows}</tbody></table></div></section>"""
    return shell("catalogo", "Catálogo", [("Ferretería Luna", "resumen.html"), ("Catálogo", None)], btn("Importar Excel", "up") + btn("Nuevo producto", "plus", True), body)


def informacion():
    faqs = [
        ("¿Hacen entregas a domicilio?", "Sí, en Coyoacán, Tlalpan y Benito Juárez de lunes a sábado. Envío gratis desde $3,000.", "Usada 38 veces"),
        ("¿Qué formas de pago aceptan?", "Efectivo, tarjeta de débito y crédito, y transferencia. Meses sin intereses desde $5,000.", "Usada 27 veces"),
        ("¿Dónde están?", "Av. Ejemplo 123, col. Centro, CDMX. Estacionamiento para clientes.", "Usada 19 veces"),
        ("¿Dan factura?", "Sí. Pide tu factura el mismo mes de la compra con tu RFC y uso de CFDI.", "Usada 11 veces"),
    ]
    faq_html = "".join(f'<li><div class="grow"><div class="title">{q}</div><div class="sub" style="color:var(--mute)">{a}</div></div><span class="faint" style="font-size:12.5px;white-space:nowrap">{u}</span></li>' for q, a, u in faqs)
    gaps = [("¿Puedo facturar una compra de noviembre?", "Ricardo Pérez · hoy"), ("¿Rentan revolvedora?", "Jorge Medina · ayer"), ("¿Tienen tablaroca de 1/2?", "@arq.paulina · lun")]
    gap_html = "".join(f'<li><div class="grow"><div class="title">{q}</div><div class="sub">{s}</div></div><button class="btn" type="button">Responder</button></li>' for q, s in gaps)
    body = page_h("Información", "Lo que el asistente sabe de tu negocio. Si algo no está aquí, no lo inventa: le dice al cliente que una persona le contesta.")
    body += f"""<div class="grid split">
<section class="card"><div class="card-h"><h2>Respuestas que usa el asistente</h2><button class="btn ghost" type="button">{ic("plus")}Agregar</button></div><ul class="list">{faq_html}</ul></section>
<div class="grid" style="align-content:start">
<section class="card"><div class="card-h"><h2>Preguntas sin respuesta</h2><span class="pill acc">3</span></div><ul class="list">{gap_html}</ul></section>
<section class="card"><div class="card-h"><h2>Datos del negocio</h2></div><div class="card-b"><dl class="kv"><dt>Nombre</dt><dd>Ferretería Luna</dd><dt>Giro</dt><dd>Ferretería y materiales</dd><dt>Teléfono</dt><dd class="num">55 1234 0000</dd><dt>Sitio</dt><dd>ferreterialuna.mx</dd></dl></div></section>
</div></div>"""
    return shell("informacion", "Información", [("Ferretería Luna", "resumen.html"), ("Información", None)], btn("Probar al asistente", "msg", True), body)


def factura():
    lines = [("Plan base", "Incluye 400 conversaciones", "$2,490.00"), ("Conversaciones extra", "0 de $3.00 c/u", "$0.00"), ("Uso de inteligencia artificial", "Gemini, según consumo", "$142.30"), ("Campaña promo_mayoreo_enero", "Pendiente de enviar", "—")]
    rows = "".join(f'<tr><td><div style="font-weight:500">{a}</div><div class="faint" style="font-size:13px">{b}</div></td><td class="r num">{c}</td></tr>' for a, b, c in lines)
    hist = [("Noviembre 2026", "$2,611.80", "Pagada"), ("Octubre 2026", "$2,576.40", "Pagada"), ("Septiembre 2026", "$2,490.00", "Pagada")]
    hist_rows = "".join(f'<tr><td>{a}</td><td class="r num">{b}</td><td><span class="pill ok"><span class="dot"></span>{c}</span></td><td class="r"><button class="btn ghost" type="button">{ic("down")}PDF</button></td></tr>' for a, b, c in hist)
    body = page_h("Mi factura", "Lo que llevas este mes, al día. Pagas una base fija con conversaciones incluidas, y solo lo extra si creces.")
    body += f"""<div class="grid g3">
<div class="card kpi"><span class="label">Total del mes hasta hoy</span><span class="value num">$2,632.30</span><span class="delta">Más IVA · corte el 31 de diciembre</span></div>
<div class="card kpi"><span class="label">Conversaciones</span><span class="value num">225 <span class="faint" style="font-size:15px">/ 400</span></span><div class="meter" style="margin-top:6px"><span style="width:56%"></span></div></div>
<div class="card kpi"><span class="label">Proyección al cierre</span><span class="value num">~357</span><span class="delta">Dentro de lo incluido</span></div>
</div>
<div class="grid split">
<section class="card"><div class="card-h"><h2>Diciembre 2026</h2><span class="sample">Cifras de ejemplo</span></div><div class="scroll"><table class="tbl"><tbody>{rows}<tr><td style="font-weight:600">Total sin IVA</td><td class="r num" style="font-weight:600">$2,632.30</td></tr></tbody></table></div></section>
<section class="card"><div class="card-h"><h2>Facturas anteriores</h2></div><div class="scroll"><table class="tbl"><tbody>{hist_rows}</tbody></table></div></section>
</div>"""
    return shell("factura", "Mi factura", [("Ferretería Luna", "resumen.html"), ("Mi factura", None)], btn("Datos de facturación") + btn("Método de pago", None, True), body)


def configuracion():
    def sw(id_, on=True):
        return f'<label class="switch"><input type="checkbox" id="{id_}"{" checked" if on else ""}><span></span><b class="sr">Activar</b></label>'
    body = page_h("Configuración", "Cómo se comporta el asistente y a quién avisa. Los flujos de conversación los ajusta el equipo de Kaab contigo.")
    body += f"""<div class="grid g2">
<section class="card"><div class="card-h"><h2>Canales</h2></div><ul class="list">
<li><span class="avatar" style="background:#25d36622;color:#25d366;border-color:transparent">{ic("msg")}</span><div class="grow"><div class="title">WhatsApp</div><div class="sub num">+52 55 1234 0000 · número verificado</div></div><span class="pill ok"><span class="dot"></span>Conectado</span></li>
<li><span class="avatar" style="background:#c1358422;color:#e1306c;border-color:transparent">{ic("msg")}</span><div class="grow"><div class="title">Instagram</div><div class="sub">@ferreterialuna</div></div><span class="pill ok"><span class="dot"></span>Conectado</span></li>
<li><span class="avatar">{ic("link")}</span><div class="grow"><div class="title">Messenger</div><div class="sub">Página de Facebook</div></div><button class="btn" type="button">Conectar</button></li>
</ul></section>
<section class="card"><div class="card-h"><h2>Asistente</h2></div>
<div class="set"><b>Contestar fuera de horario</b><small>Agenda y cotiza aunque la tienda esté cerrada.</small>{sw("s1")}</div>
<div class="set"><b>Pausa cuando tú contestas</b><small>Se calla en ese chat durante 12 horas o hasta que se lo devuelvas.</small>{sw("s2")}</div>
<div class="set"><b>Recordatorio un día antes</b><small>Para entregas y citas agendadas.</small>{sw("s3")}</div>
<div class="set"><b>Tono</b><small>Cómo le habla a tus clientes.</small><select class="input" style="width:auto" aria-label="Tono"><option>Cercano, de tú</option><option>Formal, de usted</option></select></div>
</section>
<section class="card"><div class="card-h"><h2>Avisos al dueño</h2></div>
<div class="set"><b>Cuando alguien pide una persona</b><small>Te escribe a tu WhatsApp personal.</small>{sw("s4")}</div>
<div class="set"><b>Reporte diario a las 20:00</b><small>Resumen de conversaciones, citas y pendientes.</small>{sw("s5")}</div>
<div class="set"><b>Cotizaciones mayores a $20,000</b><small>Para que les des seguimiento tú.</small>{sw("s6", False)}</div>
</section>
<section class="card"><div class="card-h"><h2>Equipo</h2><button class="btn ghost" type="button">{ic("plus")}Invitar</button></div><ul class="list">
<li><span class="avatar acc">LM</span><div class="grow"><div class="title">Luna Martínez</div><div class="sub">Dueña · ve todo</div></div><span class="pill">Admin</span></li>
<li><span class="avatar">JR</span><div class="grow"><div class="title">Javier Ríos</div><div class="sub">Mostrador · bandeja y agenda</div></div><span class="pill">Equipo</span></li>
</ul></section>
<section class="card" style="grid-column:1/-1"><div class="card-h"><h2>{ic("shield")}Protección de datos</h2></div>
<div class="set"><b>Filtro de datos sensibles</b><small>Antes de que un mensaje llegue a la inteligencia artificial, se quitan datos personales sensibles. En consultorios el filtro es estricto y nunca se procesan datos de salud.</small><select class="input" style="width:auto" aria-label="Nivel del filtro"><option>Ligero (comercio)</option><option>Estricto (salud)</option></select></div>
<div class="set"><b>Borrar audios después de transcribir</b><small>Las notas de voz se transcriben y se eliminan.</small>{sw("s7")}</div>
</section>
</div>"""
    return shell("configuracion", "Configuración", [("Ferretería Luna", "resumen.html"), ("Configuración", None)], btn("Guardar cambios", None, True), body)


PAGES = {
    "resumen": resumen, "bandeja": bandeja, "clientes": clientes, "cliente": cliente, "embudo": embudo,
    "pendientes": pendientes, "agenda": agenda, "catalogo": catalogo, "informacion": informacion,
    "factura": factura, "configuracion": configuracion,
}

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for slug, fn in PAGES.items():
        (OUT / f"{slug}.html").write_text(fn(), encoding="utf-8")
    (OUT / "index.html").write_text('<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=resumen.html"><link rel="canonical" href="resumen.html"><title>Kaab</title><a href="resumen.html">Abrir el panel</a>', encoding="utf-8")
    print("built", len(PAGES), "pages")
