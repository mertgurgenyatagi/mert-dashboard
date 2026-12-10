/* Everything the page saves, plus the look settings.
   Loaded in <head>, so the theme and spacing are in place before anything is drawn. */
const Store = (() => {
  const PREFIX = 'dash.';

  const DEFAULTS = {
    settings: {
      theme: 'light',
      padX: 64,
      padY: 36,
      gap: 18,
      imageFit: 'contain',
      textScale: 100,
      hidden: {},
      weatherHours: [14, 18, 23],
      clearHour: 8,
      sound: true,
    },
    bookmarks: Array(9).fill(null), // { url, name, icon }, { empty: true }, or null to fill from most visited
    blocked: [],                    // { url, name }: removed, so never used to fill a circle
    events: [],                     // { id, name, short, date: 'YYYY-MM-DD', time: 'HH:MM' }
    tasks: [],                      // { id, text, done, created }
    notes: 'get stuff done today',
    bigText: 'don’t forget to write a song today idiot',
    imageStamp: 0,                  // changes when the image does, so other tabs notice
    weather: null,
    topSites: [],
  };

  function get(key) {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw !== null) {
      try { return JSON.parse(raw); } catch { /* damaged: use the default */ }
    }
    return structuredClone(DEFAULTS[key]);
  }

  function set(key, value) {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  }

  function settings() {
    const saved = get('settings');
    return { ...DEFAULTS.settings, ...saved, hidden: { ...saved.hidden } };
  }

  function saveSettings(patch) {
    set('settings', { ...settings(), ...patch });
    applyLook();
  }

  function applyLook() {
    const s = settings();
    const root = document.documentElement;
    root.dataset.theme = s.theme;
    root.dataset.fit = s.imageFit;
    root.dataset.hide = Object.keys(s.hidden).filter((part) => s.hidden[part]).join(' ');
    root.style.setProperty('--pad-x', `${s.padX}px`);
    root.style.setProperty('--pad-y', `${s.padY}px`);
    root.style.setProperty('--gap', `${s.gap}px`);
    root.style.setProperty('--text-scale', s.textScale / 100);
  }

  /* Calls fn(key) when another tab, or the settings page, changes something. */
  function onChange(fn) {
    window.addEventListener('storage', (e) => {
      if (!e.key?.startsWith(PREFIX)) return;
      const key = e.key.slice(PREFIX.length);
      if (key === 'settings') applyLook();
      fn(key);
    });
  }

  /* The image is too big for localStorage, so it lives in IndexedDB. */
  function files(mode, run) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('dashboard', 1);
      open.onupgradeneeded = () => open.result.createObjectStore('files');
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const db = open.result;
        const tx = db.transaction('files', mode);
        const request = run(tx.objectStore('files'));
        tx.oncomplete = () => { db.close(); resolve(request.result); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      };
    });
  }

  const image = () => files('readonly', (s) => s.get('image'));

  async function setImage(blob) {
    await files('readwrite', (s) => (blob ? s.put(blob, 'image') : s.delete('image')));
    set('imageStamp', Date.now());
  }

  applyLook();

  return { DEFAULTS, get, set, settings, saveSettings, onChange, image, setImage };
})();
