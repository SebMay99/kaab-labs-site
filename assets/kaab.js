// Shared behaviour: theme toggle, mobile menu, small demo interactions.
(function () {
  const root = document.documentElement;
  const KEY = 'kaab-theme';

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem(KEY, theme); } catch (e) { /* storage may be unavailable */ }
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
      b.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
      b.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  }
  setTheme(root.getAttribute('data-theme') || 'dark');
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-theme-toggle]');
    if (t) setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');

    const m = e.target.closest('[data-menu]');
    if (m) document.querySelector('.app')?.classList.toggle('open');

    // Segmented buttons and filter chips: one pressed per group.
    const seg = e.target.closest('[data-group] > button, [data-group] > .chip');
    if (seg) {
      seg.parentElement.querySelectorAll(':scope > button, :scope > .chip').forEach((b) => b.setAttribute('aria-pressed', String(b === seg)));
      const target = seg.dataset.show;
      if (target) {
        const scope = seg.closest('[data-scope]') || document;
        scope.querySelectorAll('[data-pane]').forEach((p) => { p.hidden = p.dataset.pane !== target; });
      }
    }

    // Inbox: pick a conversation.
    const th = e.target.closest('.thread-i[data-thread]');
    if (th) {
      th.parentElement.querySelectorAll('.thread-i').forEach((b) => b.setAttribute('aria-current', String(b === th)));
      document.querySelectorAll('[data-convo]').forEach((p) => { p.hidden = p.dataset.convo !== th.dataset.thread; });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelector('.app.open')?.classList.remove('open');
  });

  // Animated phone on the landing page.
  const phone = document.querySelector('[data-phone]');
  if (!phone) return;
  const SCRIPTS = {
    wa: {
      name: 'Consultorio Dra. Pérez', sub: 'en línea', av: 'CP',
      m: [
        ['c', 'Hola, ¿tienen cita para mañana en la tarde?', '21:42'],
        ['b', '¡Hola! Soy el asistente del consultorio. Mañana martes tengo estos horarios libres:', '21:42', ['16:00', '17:00', '18:30']],
        ['c', 'A las 5, por favor. ¿Cuánto cuesta la consulta?', '21:43'],
        ['b', 'Listo, quedó tu cita el martes 22 a las 17:00. La consulta general cuesta $600. Un día antes te mando recordatorio.', '21:43'],
        ['c', '¿Puedo hablar con la doctora?', '21:44'],
        ['b', 'Claro, ya le avisé. Te contesta en cuanto pueda.', '21:44'],
      ],
    },
    ig: {
      name: 'estudio.luna', sub: 'Estética · activo ahora', av: 'EL',
      m: [
        ['c', 'Hola, ¿cuánto cuesta corte y tinte?', '19:05'],
        ['b', '¡Hola! Corte de dama $350 y tinte desde $900. Juntos quedan en $1,250. ¿Te aparto un lugar?', '19:05'],
        ['c', 'Sí, el sábado en la mañana', '19:06'],
        ['b', 'El sábado 26 tengo estos horarios con Mariana:', '19:06', ['10:00', '11:30']],
        ['c', 'A las 10', '19:06'],
        ['b', 'Listo, quedaste el sábado 26 a las 10:00. El viernes te mando recordatorio.', '19:07'],
      ],
    },
  };
  const chat = phone.querySelector('.chat');
  const msgs = phone.querySelector('.msgs');
  const nameEl = phone.querySelector('[data-name]');
  const subEl = phone.querySelector('[data-sub]');
  const avEl = phone.querySelector('[data-av]');
  const tabs = document.querySelectorAll('[data-app]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer = null;
  let run = 0;

  function bubble(m) {
    const d = document.createElement('div');
    d.className = 'bub enter' + (m[0] === 'c' ? ' me' : '');
    d.textContent = m[1];
    if (m[3]) {
      const s = document.createElement('div');
      s.className = 'slots';
      m[3].forEach((v) => { const x = document.createElement('span'); x.textContent = v; s.appendChild(x); });
      d.appendChild(s);
    }
    const t = document.createElement('span');
    t.className = 't';
    t.textContent = m[2];
    d.appendChild(t);
    return d;
  }
  const wait = (ms) => new Promise((r) => { timer = setTimeout(r, ms); });

  async function play(app) {
    const id = ++run;
    clearTimeout(timer);
    const s = SCRIPTS[app];
    chat.classList.toggle('ig', app === 'ig');
    nameEl.textContent = s.name; subEl.textContent = s.sub; avEl.textContent = s.av;
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.app === app)));
    msgs.replaceChildren();
    if (reduce.matches) { s.m.forEach((m) => msgs.appendChild(bubble(m))); return; }
    for (const m of s.m) {
      if (m[0] === 'b') {
        const ty = document.createElement('div');
        ty.className = 'bub typing';
        ty.innerHTML = '<i></i><i></i><i></i>';
        msgs.appendChild(ty);
        await wait(1100); if (id !== run) return;
        ty.remove();
      } else {
        await wait(800); if (id !== run) return;
      }
      msgs.appendChild(bubble(m));
      await wait(m[0] === 'b' ? 1300 : 400); if (id !== run) return;
    }
    await wait(3200); if (id !== run) return;
    play(app === 'wa' ? 'ig' : 'wa');
  }
  tabs.forEach((t) => t.addEventListener('click', () => play(t.dataset.app)));
  reduce.addEventListener?.('change', () => play('wa'));
  play('wa');
})();
