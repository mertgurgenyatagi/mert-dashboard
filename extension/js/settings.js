/* The settings page. Everything saves as soon as it changes. */
(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  // Opened in a tab of its own, so going back means closing it.
  $('.back').addEventListener('click', (e) => {
    if (history.length > 1) return;
    e.preventDefault();
    window.close();
  });

  /* ---------- space and text size ---------- */
  const sliders = $$('[data-setting]');
  function drawSliders() {
    for (const slider of sliders) {
      slider.value = Store.settings()[slider.dataset.setting];
      slider.nextElementSibling.textContent = slider.value + (slider.dataset.setting === 'textScale' ? '%' : ' px');
    }
  }
  for (const slider of sliders) {
    slider.addEventListener('input', () => {
      Store.saveSettings({ [slider.dataset.setting]: Number(slider.value) });
      drawSliders();
    });
  }
  $('#reset-space').addEventListener('click', () => {
    const { padX, padY, gap } = Store.DEFAULTS.settings;
    Store.saveSettings({ padX, padY, gap });
    drawSliders();
  });
  drawSliders();

  /* ---------- bookmarks ---------- */
  const rows = $('#bookmark-rows');
  rows.innerHTML = Array.from({ length: 9 }, (_, i) => `
    <li data-i="${i}">
      <span>${i + 1}</span>
      <input type="text" name="url" inputmode="url" spellcheck="false" autocomplete="off" aria-label="Address of bookmark ${i + 1}">
      <input type="text" name="name" autocomplete="off" aria-label="Name of bookmark ${i + 1}">
      <select name="icon" aria-label="Icon of bookmark ${i + 1}">${Icons.options}</select>
      <button class="btn" type="button" data-remove title="Leave this circle empty and hide the site">Remove</button>
      <button class="btn" type="button" data-auto title="Fill this circle with a most visited site">Most visited</button>
    </li>`).join('');

  let topSites = Store.get('topSites');
  const fields = (li) => ({
    url: li.querySelector('[name="url"]'),
    name: li.querySelector('[name="name"]'),
    icon: li.querySelector('[name="icon"]'),
    remove: li.querySelector('[data-remove]'),
    auto: li.querySelector('[data-auto]'),
  });

  function drawBookmarks() {
    const saved = Store.get('bookmarks');
    const slots = Sites.slots(topSites);
    [...rows.children].forEach((li, i) => {
      const { url, name, icon, remove, auto } = fields(li);
      const own = saved[i]?.url ? saved[i] : null;
      const site = slots[i]?.url ? slots[i] : null;
      url.value = own?.url || '';
      name.value = own?.name || '';
      icon.value = own?.icon || 'auto';
      url.placeholder = saved[i]?.empty ? 'Left empty' : !own && site ? `Most visited: ${site.url}` : 'Address';
      name.placeholder = site?.name || 'Name';
      icon.disabled = !own;
      remove.disabled = !site;
      auto.disabled = !saved[i];
      url.classList.remove('is-wrong');
    });
  }

  function drawHidden() {
    const blocked = Store.get('blocked');
    $('#hidden-sites').innerHTML = blocked.length
      ? blocked.map((b) => `
        <li>
          <b>${Lib.esc(b.name)}</b>
          <span class="muted" title="${Lib.esc(b.url)}">${Lib.esc(b.url)}</span>
          <button class="btn" type="button" data-url="${Lib.esc(b.url)}">Allow again</button>
        </li>`).join('')
      : '<li class="muted">Nothing hidden.</li>';
  }

  function drawAll() {
    drawBookmarks();
    drawHidden();
  }

  rows.addEventListener('change', (e) => {
    const li = e.target.closest('li');
    const i = Number(li.dataset.i);
    const { url, name, icon } = fields(li);
    const saved = Store.get('bookmarks')[i];
    let address = url.value.trim();
    // Naming a most-visited circle keeps that site there under the new name.
    if (!address && !saved && name.value.trim()) address = Sites.slots(topSites)[i]?.url || '';
    if (!address) {
      if (saved?.url) {
        Sites.put(i, null);
        drawAll();
      }
      return;
    }
    const full = Sites.normalise(address);
    url.classList.toggle('is-wrong', !full);
    if (full) {
      Sites.put(i, { url: full, name: name.value.trim(), icon: icon.value });
      drawAll();
    }
  });
  rows.addEventListener('click', (e) => {
    if (!e.target.matches('button')) return;
    const i = Number(e.target.closest('li').dataset.i);
    if (e.target.matches('[data-remove]')) Sites.remove(i, Sites.slots(topSites)[i]);
    else Sites.put(i, null);
    drawAll();
  });
  $('#hidden-sites').addEventListener('click', (e) => {
    if (!e.target.matches('button')) return;
    Sites.allow(e.target.dataset.url);
    drawAll();
  });
  drawAll();
  Sites.mostVisited().then((sites) => { topSites = sites; drawBookmarks(); });
  // The dashboard is usually open in the next tab, and bookmarks can be changed there too.
  Store.onChange((key) => { if (key === 'bookmarks' || key === 'blocked') drawAll(); });

  /* ---------- what's shown ---------- */
  const PARTS = {
    bookmarks: 'Bookmarks', wiki: 'Wikipedia box', notes: 'Notes',
    image: 'Image', bigtext: 'Large text', weather: 'Weather',
    todo: 'To-do list', upcoming: 'Coming up', calendar: 'Calendar',
  };
  $('#parts').innerHTML = Object.entries(PARTS).map(([key, label]) =>
    `<label><input type="checkbox" value="${key}"${Store.settings().hidden[key] ? '' : ' checked'}> ${label}</label>`).join('');
  $('#parts').addEventListener('change', (e) => {
    const { hidden } = Store.settings();
    hidden[e.target.value] = !e.target.checked;
    Store.saveSettings({ hidden });
  });

  /* ---------- image fit and colours ---------- */
  for (const radio of $$('input[type="radio"]')) {
    radio.checked = Store.settings()[radio.name] === radio.value;
    radio.addEventListener('change', () => Store.saveSettings({ [radio.name]: radio.value }));
  }

  /* ---------- image ---------- */
  const picker = $('#image-file');
  async function drawImageState() {
    const blob = await Store.image().catch(() => null);
    $('#image-state').textContent = blob ? `Showing ${blob.name || 'your image'}` : 'No image yet';
    $('#remove-image').disabled = !blob;
  }
  $('#choose-image').addEventListener('click', () => picker.click());
  picker.addEventListener('change', async () => {
    const file = picker.files[0];
    picker.value = '';
    if (!file) return;
    await Store.setImage(file);
    drawImageState();
  });
  $('#remove-image').addEventListener('click', async () => {
    if (!confirm('Remove the image from the page?')) return;
    await Store.setImage(null);
    drawImageState();
  });
  drawImageState();

  /* ---------- large text ---------- */
  const bigText = $('#big-text');
  bigText.value = Store.get('bigText');
  bigText.addEventListener('input', () => Store.set('bigText', bigText.value.trim()));

  /* ---------- to-do list ---------- */
  const hours = (selected) => Array.from({ length: 24 }, (_, h) =>
    `<option value="${h}"${h === selected ? ' selected' : ''}>${Lib.pad(h)}:00</option>`).join('');

  const clearHour = $('#clear-hour');
  clearHour.innerHTML = hours(Store.settings().clearHour);
  clearHour.addEventListener('change', () => {
    // Today's tasks survive the change: moving the time shouldn't wipe the list on the spot.
    const cut = Lib.lastClear(new Date(), Store.settings().clearHour);
    const current = Store.get('tasks').filter((t) => t.created >= cut);
    Store.set('tasks', current.map((t) => ({ ...t, created: Date.now() })));
    Store.saveSettings({ clearHour: Number(clearHour.value) });
  });

  const sound = $('#sound');
  sound.checked = Store.settings().sound;
  sound.addEventListener('change', () => Store.saveSettings({ sound: sound.checked }));
  $('#try-bell').addEventListener('click', Lib.bell);

  /* ---------- weather times ---------- */
  const times = $$('.wx-hour');
  times.forEach((select, i) => {
    select.innerHTML = hours(Store.settings().weatherHours[i]);
    select.addEventListener('change', () => Store.saveSettings({ weatherHours: times.map((s) => Number(s.value)) }));
  });
})();
