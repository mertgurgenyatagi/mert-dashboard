/* What the nine bookmark circles hold. Used by the dashboard and by settings. */
const Sites = (() => {
  const host = (url) => {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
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

  /* Nine slots: the ones set by hand stay where they are, the rest fill with most visited. */
  function slots(topSites) {
    const set = Store.get('bookmarks');
    const taken = new Set(set.filter(Boolean).map((b) => host(b.url)));
    const spare = topSites.filter((s) => {
      const h = host(s.url);
      if (!h || !/^https?:/.test(s.url) || taken.has(h)) return false;
      taken.add(h);
      return true;
    });
    return Array.from({ length: 9 }, (_, i) => {
      if (set[i]) return { ...set[i], name: set[i].name || nameFor(set[i].url), auto: false };
      const s = spare.shift();
      return s ? { url: s.url, name: nameFor(s.url, s.title), auto: true } : null;
    });
  }

  return { logoFor, nameFor, normalise, mostVisited, slots };
})();
