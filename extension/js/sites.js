/* What the nine bookmark circles hold. Used by the dashboard and by settings. */
const Sites = (() => {
  const host = (url) => {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
  };

  /* One address, however it's written: http or https, with or without www or a closing slash. */
  const key = (url) => {
    try {
      const u = new URL(url);
      return u.host.replace(/^www\./, '') + u.pathname.replace(/\/$/, '') + u.search + u.hash;
    } catch { return url; }
  };

  /* Which sites the page has its own logo for. */
  const LOGOS = [
    ['music', (url) => url.includes('FihK4RSExwrGa77s1UPqwT')], // the track plan
    ['shirt', (url) => url.includes('7Uum8AhSn5rydGv2jKdMsP')], // the laundry chart
    ['youtube', (url, h) => h === 'youtube.com' || h === 'youtu.be'],
    ['claude', (url, h) => h === 'claude.ai'],
    ['whatsapp', (url, h) => h === 'whatsapp.com' || h === 'web.whatsapp.com'],
    ['instagram', (url, h) => h === 'instagram.com'],
    ['gmail', (url, h) => h === 'mail.google.com' || h === 'gmail.com'],
    ['github', (url, h) => h === 'github.com'],
    ['wikipedia', (url, h) => h.endsWith('wikipedia.org')],
  ];
  const logoFor = (url) => LOGOS.find(([, test]) => test(url, host(url)))?.[0];

  /* A name for a site that hasn't been given one. */
  function nameFor(url, title = '') {
    const logo = logoFor(url);
    if (logo === 'music') return 'Track plan';
    if (logo === 'shirt') return 'Laundry';
    if (logo) return Icons.BRANDS[logo].name;
    if (title && title.length <= 14) return title;
    const parts = host(url).split('.');
    // "bbc.co.uk" and "itu.edu.tr" are named by what comes before the two endings
    const main = parts.length > 2 && parts.at(-2).length <= 3 ? parts.at(-3) : parts.at(-2) || parts[0];
    return main ? main[0].toUpperCase() + main.slice(1) : url;
  }

  /* "youtube.com" → "https://youtube.com/". Returns '' for anything that isn't a web address. */
  function normalise(text) {
    const t = text.trim();
    if (!t || /\s/.test(t)) return '';
    try {
      const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(t) ? t : `https://${t}`);
      if (url.protocol === 'file:') return url.href;
      const real = url.hostname.includes('.') || url.hostname === 'localhost';
      return /^https?:$/.test(url.protocol) && real ? url.href : '';
    } catch {
      return '';
    }
  }

  function mostVisited() {
    return new Promise((resolve) => {
      if (!globalThis.chrome?.topSites) return resolve(Store.get('topSites'));
      chrome.topSites.get((sites) => {
        Store.set('topSites', sites); // kept so the next tab can draw them straight away
        resolve(sites);
      });
    });
  }

  /* The nine circles. Each is set by hand, left empty, or (when nothing is saved for it)
     filled from the most visited sites. A slot comes back as the site it shows,
     { empty: true }, or null when there is no site left to fill it with. */
  function slots(topSites) {
    const set = Store.get('bookmarks');
    // Only the very same address is skipped: a bookmark to one page of a site leaves the rest of it.
    const skip = new Set([...set.filter((b) => b?.url), ...Store.get('blocked')].map((b) => key(b.url)));
    const sites = new Set();
    const spare = topSites.filter((s) => {
      const h = host(s.url);
      if (!h || !/^https?:/.test(s.url) || skip.has(key(s.url)) || sites.has(h)) return false;
      sites.add(h);
      return true;
    });
    return Array.from({ length: 9 }, (_, i) => {
      if (set[i]?.empty) return { empty: true };
      if (set[i]) return { ...set[i], name: set[i].name || nameFor(set[i].url), auto: false };
      const s = spare.shift();
      return s ? { url: s.url, name: nameFor(s.url, s.title), auto: true } : null;
    });
  }

  /* Takes an address off the hidden list. */
  function allow(url) {
    const blocked = Store.get('blocked');
    const rest = blocked.filter((b) => key(b.url) !== key(url));
    if (rest.length !== blocked.length) Store.set('blocked', rest);
  }

  /* value: { url, name, icon }, { empty: true }, or null to fill from most visited. */
  function put(i, value) {
    const saved = Store.get('bookmarks');
    saved[i] = value;
    Store.set('bookmarks', saved);
    if (value?.url) allow(value.url); // added by hand, so evidently wanted
  }

  /* Empties circle i and hides the address it showed, so it doesn't come back somewhere else. */
  function remove(i, shown) {
    if (shown?.url) {
      allow(shown.url); // so it's never listed twice
      Store.set('blocked', [...Store.get('blocked'), { url: shown.url, name: shown.name }]);
    }
    put(i, { empty: true });
  }

  return { logoFor, nameFor, normalise, mostVisited, slots, put, remove, allow };
})();
