/* The small windows the page has: the event and bookmark editors, and "are you sure". */
const Dialogs = (() => {
  function open(html) {
    const dialog = document.createElement('dialog');
    dialog.innerHTML = html;
    document.body.append(dialog);
    dialog.addEventListener('close', () => dialog.remove());
    // a click on the dimmed page around it closes it
    dialog.addEventListener('mousedown', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.showModal();
    return dialog;
  }

  function confirm(question) {
    return new Promise((resolve) => {
      const dialog = open(`
        <form method="dialog" class="dlg">
          <h3>${Lib.esc(question)}</h3>
          <p class="hint">Are you sure? There’s no undo.</p>
          <div class="dlg-actions">
            <button class="btn" value="no" autofocus>Cancel</button>
            <button class="btn danger" value="yes">Delete</button>
          </div>
        </form>`);
      dialog.addEventListener('close', () => resolve(dialog.returnValue === 'yes'));
    });
  }

  /* Takes an existing event, or just { date } for a new one. */
  function editEvent(event) {
    if (!event) return;
    const isNew = !event.id;
    // The label follows the name until it has been typed by hand.
    let ownLabel = !isNew && event.short !== Lib.shortLabel(event.name);

    const dialog = open(`
      <form class="dlg" novalidate>
        <h3>${isNew ? 'New event' : 'Edit event'}</h3>
        <label class="field">Name<input name="name" autocomplete="off" value="${Lib.esc(event.name || '')}" autofocus></label>
        <div class="fields">
          <label class="field">Date<input name="date" type="date" value="${event.date}"></label>
          <label class="field">Time<input name="time" autocomplete="off" inputmode="numeric" placeholder="14:00" value="${event.time || ''}"></label>
        </div>
        <label class="field">On the calendar<input name="short" autocomplete="off" spellcheck="false" value="${Lib.esc(event.short || '')}"></label>
        <p class="hint">Filled in for you. Two words of five letters at most.</p>
        <p class="error" role="alert" hidden></p>
        <div class="dlg-actions">
          ${isNew ? '' : '<button type="button" class="btn" data-delete>Delete</button>'}
          <button type="button" class="btn" data-cancel>Cancel</button>
          <button class="btn primary">${isNew ? 'Add' : 'Save'}</button>
        </div>
      </form>`);

    const form = dialog.querySelector('form');
    const { name, date, time, short } = form.elements;
    const error = form.querySelector('.error');

    name.addEventListener('input', () => { if (!ownLabel) short.value = Lib.shortLabel(name.value); });
    short.addEventListener('input', () => {
      const held = Lib.clampLabel(short.value);
      if (held !== short.value) short.value = held;
      ownLabel = short.value.trim() !== '';
    });
    form.querySelector('[data-cancel]').addEventListener('click', () => dialog.close());
    form.querySelector('[data-delete]')?.addEventListener('click', async () => {
      if (await Calendar.remove(event.id)) dialog.close();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const at = Lib.parseTime(time.value);
      const problem = (!name.value.trim() && ['Give it a name.', name])
        || (!date.value && ['Pick a date.', date])
        || (!at && ['Give it a time, such as 14:00.', time]);
      if (problem) {
        error.textContent = problem[0];
        error.hidden = false;
        problem[1].focus();
        return;
      }
      Calendar.save({
        id: event.id || Lib.uid(),
        name: name.value.trim(),
        date: date.value,
        time: at,
        short: short.value.trim() || Lib.shortLabel(name.value),
      });
      dialog.close();
    });
  }

  /* shown is what circle i holds now, as Sites.slots() gives it. */
  function editBookmark(i, shown) {
    const saved = Store.get('bookmarks')[i];
    const own = saved?.url ? saved : null;
    const site = shown?.url ? shown : null;

    const dialog = open(`
      <form class="dlg" novalidate>
        <h3>${site ? 'Edit bookmark' : 'New bookmark'}</h3>
        <label class="field">Address<input name="url" inputmode="url" spellcheck="false" autocomplete="off" placeholder="youtube.com" value="${Lib.esc(site?.url || '')}" autofocus></label>
        <div class="fields">
          <label class="field">Name<input name="name" autocomplete="off" placeholder="${Lib.esc(site?.name || 'Filled in for you')}" value="${Lib.esc(own?.name || '')}"></label>
          <label class="field">Icon<select name="icon">${Icons.options}</select></label>
        </div>
        ${site ? '<p class="hint">Remove leaves this circle empty and hides the site. Settings can bring it back.</p>' : ''}
        ${saved ? '<button type="button" class="dlg-link" data-auto>Fill with a most visited site</button>' : ''}
        <p class="error" role="alert" hidden></p>
        <div class="dlg-actions">
          ${site ? '<button type="button" class="btn" data-delete>Remove</button>' : ''}
          <button type="button" class="btn" data-cancel>Cancel</button>
          <button class="btn primary">Save</button>
        </div>
      </form>`);

    const form = dialog.querySelector('form');
    const { url, name, icon } = form.elements;
    const error = form.querySelector('.error');
    icon.value = own?.icon || 'auto';

    const done = () => { dialog.close(); Bookmarks.render(); };
    url.addEventListener('input', () => {
      const full = Sites.normalise(url.value);
      name.placeholder = full ? Sites.nameFor(full) : 'Filled in for you';
    });
    form.querySelector('[data-cancel]').addEventListener('click', () => dialog.close());
    form.querySelector('[data-delete]')?.addEventListener('click', () => { Sites.remove(i, site); done(); });
    form.querySelector('[data-auto]')?.addEventListener('click', () => { Sites.put(i, null); done(); });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const full = Sites.normalise(url.value);
      if (!full) {
        error.textContent = 'Give it a web address, such as youtube.com.';
        error.hidden = false;
        url.focus();
        return;
      }
      Sites.put(i, { url: full, name: name.value.trim(), icon: icon.value });
      done();
    });
  }

  return { confirm, editEvent, editBookmark };
})();
