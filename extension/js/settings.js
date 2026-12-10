/* The settings page. Everything saves as soon as it changes. */
(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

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
  const icons = ['<option value="auto">Usual icon</option>',
    ...Object.entries(Icons.BRANDS).map(([key, brand]) => `<option value="${key}">${brand.name}</option>`)].join('');
  rows.innerHTML = Array.from({ length: 9 }, (_, i) => `
    <li data-i="${i}">
      <span>${i + 1}</span>
      <input type="text" name="url" inputmode="url" spellcheck="false" autocomplete="off" aria-label="Address of bookmark ${i + 1}">
      <input type="text" name="name" autocomplete="off" aria-label="Name of bookmark ${i + 1}">
      <select name="icon" aria-label="Icon of bookmark ${i + 1}">${icons}</select>
      <button class="btn" type="button">Clear</button>
    </li>`).join('');

  let topSites = Store.get('topSites');
  const fields = (li) => ({
    url: li.querySelector('[name="url"]'),
    name: li.querySelector('[name="name"]'),
    icon: li.querySelector('[name="icon"]'),
    clear: li.querySelector('button'),
  });

  function drawBookmarks() {
    const saved = Store.get('bookmarks');
    const slots = Sites.slots(topSites);
    [...rows.children].forEach((li, i) => {
      const { url, name, icon, clear } = fields(li);
      const b = saved[i];
      url.value = b?.url || '';
      name.value = b?.name || '';
      icon.value = b?.icon || 'auto';
      url.placeholder = !b && slots[i] ? `Most visited: ${slots[i].url}` : 'Address';
      name.placeholder = slots[i]?.name || 'Name';
      icon.disabled = clear.disabled = !b;
      url.classList.remove('is-wrong');
    });
  }

  function put(i, bookmark) {
    const saved = Store.get('bookmarks');
    saved[i] = bookmark;
    Store.set('bookmarks', saved);
    drawBookmarks();
  }

  rows.addEventListener('change', (e) => {
    const li = e.target.closest('li');
    const i = Number(li.dataset.i);
    const { url, name, icon } = fields(li);
    const existing = Store.get('bookmarks')[i];
    let address = url.value.trim();
    // Naming a most-visited circle keeps that site there under the new name.
    if (!address && !existing && name.value.trim()) address = Sites.slots(topSites)[i]?.url || '';
    if (!address) {
      if (existing) put(i, null);
      return;
    }
    const full = Sites.normalise(address);
    url.classList.toggle('is-wrong', !full);
    if (full) put(i, { url: full, name: name.value.trim(), icon: icon.value });
  });
  rows.addEventListener('click', (e) => {
    if (e.target.matches('button')) put(Number(e.target.closest('li').dataset.i), null);
  });
  drawBookmarks();
  Sites.mostVisited().then((sites) => { topSites = sites; drawBookmarks(); });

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
