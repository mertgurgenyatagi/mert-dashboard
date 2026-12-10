/* The calendar and "Coming up". Both show the same events. */
const Calendar = (() => {
  const grid = document.getElementById('cal-grid');
  const cards = document.getElementById('upcoming');
  const prev = document.getElementById('cal-prev');
  const STEP = 4; // weeks per arrow press: the last row stays in view as the first
  let ahead = 0;
  let shownCards = '';

  const events = () => Store.get('events');
  const find = (id) => events().find((e) => e.id === id);

  function save(event) {
    Store.set('events', [...events().filter((e) => e.id !== event.id), event]);
    render();
  }

  async function remove(id) {
    const event = find(id);
    if (!event || !(await Dialogs.confirm(`Delete “${event.name}”?`))) return false;
    Store.set('events', events().filter((e) => e.id !== id));
    render();
    return true;
  }

  const cross = (event, className) =>
    `<button class="${className}" type="button" aria-label="Delete ${Lib.esc(event.name)}">${Icons.all.x}</button>`;

  /* ---------- calendar ---------- */
  function renderGrid() {
    const now = new Date();
    const today = Lib.dateKey(now);
    const start = Lib.calendarStart(now, ahead);
    const byDay = {};
    for (const e of events().sort(Lib.byWhen)) (byDay[e.date] ||= []).push(e);

    let html = '';
    for (let i = 0; i < 35; i++) {
      const date = Lib.addDays(start, i);
      const key = Lib.dateKey(date);
      const list = byDay[key] || [];
      const classes = ['cal-day', key < today && 'is-past', key === today && 'is-today', list.length && 'has-event'];
      const month = date.getDate() === 1 ? `<span class="cal-mon">${Lib.MONTHS[date.getMonth()].slice(0, 3)}</span>` : '';
      const labels = list.map((e) => `
        <div class="cal-ev" data-id="${e.id}">
          <span class="cal-ev-label">${e.short.trim().split(/\s+/).map((w) => `<span>${Lib.esc(w)}</span>`).join(' ')}</span>
          ${cross(e, 'cal-x')}
        </div>`).join('');
      const many = ['one', 'two'][list.length - 1] || 'many';
      html += `<div class="${classes.filter(Boolean).join(' ')}" data-date="${key}"><span class="n">${date.getDate()}</span>${month}${
        list.length ? `<div class="cal-evs ${many}">${labels}</div>` : ''}</div>`;
    }
    grid.innerHTML = html;

    // Flipped ahead, the heading follows the middle of what's on screen.
    const heading = ahead ? Lib.addDays(start, 17) : now;
    document.getElementById('cal-month').textContent = Lib.MONTHS[heading.getMonth()];
    document.getElementById('cal-year').textContent = heading.getFullYear();
    prev.disabled = ahead === 0;
    fit();
  }

  /* Shrinks any label too wide for its square. */
  function fit() {
    for (const el of grid.querySelectorAll('.cal-ev')) {
      el.style.fontSize = '';
      const room = el.closest('.cal-day').clientWidth - 6;
      const width = el.querySelector('.cal-ev-label').offsetWidth;
      if (width > room) el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * room) / width}px`;
    }
  }

  /* ---------- coming up ---------- */
  function renderUpcoming() {
    const now = new Date();
    const list = Lib.upcoming(events(), now);
    const html = list.length ? list.map((e) => {
      const date = Lib.fromKey(e.date);
      const days = Lib.daysBetween(now, date);
      const when = { '-1': 'Yesterday', 0: 'Today', 1: 'Tomorrow' }[days] || `In ${days} days`;
      return `<li class="ev${days === 0 ? ' is-today' : ''}" data-id="${e.id}">
        <span class="ev-date"><span class="ev-d">${date.getDate()}</span><span class="ev-dow">${Lib.DOW[date.getDay()]}</span><span class="ev-m">${Lib.MONTHS[date.getMonth()].slice(0, 3)}</span></span>
        <span class="ev-name">${Lib.esc(e.name)}</span>
        <span class="ev-foot"><span class="ev-time">${e.time}</span><span class="ev-rel">${when}</span></span>
        ${cross(e, 'x')}
      </li>`;
    }).join('') : '<li class="nothing">Nothing coming up.<br>Double-click a day below to add something.</li>';
    // Redraw only on a real change, so a hovered card doesn't flicker.
    if (html !== shownCards) cards.innerHTML = shownCards = html;
  }

  function render() {
    renderGrid();
    renderUpcoming();
  }

  /* Back to the current weeks. */
  function home() {
    ahead = 0;
    render();
  }

  /* ---------- actions: double-click to add or edit, × to delete, single click does nothing ---------- */
  for (const area of [grid, cards]) {
    area.addEventListener('click', (e) => {
      if (e.target.closest('button')) remove(e.target.closest('[data-id]').dataset.id);
    });
    area.addEventListener('dblclick', (e) => {
      if (e.target.closest('button')) return;
      const item = e.target.closest('[data-id]');
      if (item) return Dialogs.editEvent(find(item.dataset.id));
      const day = e.target.closest('[data-date]');
      if (day) Dialogs.editEvent({ date: day.dataset.date });
    });
  }
  prev.addEventListener('click', () => { ahead = Math.max(0, ahead - STEP); renderGrid(); });
  document.getElementById('cal-next').addEventListener('click', () => { ahead += STEP; renderGrid(); });
  document.getElementById('cal-head').innerHTML = Lib.DOW_TR.map((d) => `<div class="cal-dow">${d}</div>`).join('');

  return { render, renderUpcoming, home, fit, save, remove };
})();
