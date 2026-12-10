/* Small helpers with no page of their own: dates, labels, times, the bell. */
const Lib = (() => {
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DOW_TR = ['Pzt', 'Salı', 'Çrş', 'Perş', 'Cuma', 'Cts', 'Paz'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  const pad = (n) => String(n).padStart(2, '0');
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  const dateKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  function fromKey(key, time = '00:00') {
    const [y, m, d] = key.split('-').map(Number);
    const [h, min] = time.split(':').map(Number);
    return new Date(y, m - 1, d, h, min);
  }

  function addDays(date, n) {
    const d = new Date(date);
    d.setDate(d.getDate() + n);
    return d;
  }

  const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const daysBetween = (a, b) => Math.round((startOfDay(b) - startOfDay(a)) / 864e5);

  /* The calendar's first square: Monday of last week, `weeks` later if flipped ahead. */
  const calendarStart = (now, weeks = 0) =>
    addDays(startOfDay(now), -((now.getDay() + 6) % 7) - 7 + weeks * 7);

  const byWhen = (a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);

  /* An event stays in "Coming up" until an hour after its time. */
  const upcoming = (events, now, count = 3) =>
    events.filter((e) => fromKey(e.date, e.time).getTime() + 36e5 > now.getTime())
      .sort(byWhen)
      .slice(0, count);

  /* The most recent moment the to-do list was due to empty. */
  function lastClear(now, hour) {
    const t = new Date(now);
    t.setHours(hour, 0, 0, 0);
    if (t > now) t.setDate(t.getDate() - 1);
    return t.getTime();
  }

  /* The calendar label: at most two words of five letters, such as "itufk sunum". */
  const FILLER = new Set(['a', 'an', 'the', 'of', 'for', 'to', 'at', 'in', 'on', 'with', 'and', 've', 'ile']);

  function shorten(word) {
    const letters = [...word];
    if (letters.length <= 5) return word;
    // Cutting just after a vowel reads badly ("meeti"), so drop it too ("meet").
    return letters.slice(0, /[aeiou]/.test(letters[4]) ? 4 : 5).join('');
  }

  function shortLabel(name) {
    const words = name
      .replace(/[İı]/g, 'i')
      .normalize('NFD').replace(/\p{M}/gu, '')   // ü → u, ş → s
      .toLowerCase()
      .replace(/\b\d{1,2}[:.]\d{2}\b/g, ' ')     // times
      .replace(/(\p{L})['’]\p{L}+/gu, '$1')      // Mert's, İTÜ'de
      .split(/[^\p{L}\p{N}]+/u)
      .filter(Boolean);
    const telling = words.filter((w) => !FILLER.has(w));
    const list = telling.length ? telling : words;
    const picked = list.length > 2 ? [list[0], list[list.length - 1]] : list;
    return picked.map(shorten).join(' ') || [...name.trim()].slice(0, 5).join('');
  }

  /* Holds a typed label to the same limit. A trailing space survives, so a second word can follow. */
  const clampLabel = (text) =>
    text.replace(/^\s+/, '').split(/\s+/).slice(0, 2).map((w) => [...w].slice(0, 5).join('')).join(' ');

  /* Accepts "14:00", "14.00", "1400", "930" or "9". Returns "HH:MM", or null. */
  function parseTime(text) {
    const m = String(text).trim().match(/^(\d{1,2})(?:[:. ]?(\d{2}))?$/);
    if (!m) return null;
    const h = Number(m[1]);
    const min = Number(m[2] || 0);
    return h > 23 || min > 59 ? null : `${pad(h)}:${pad(min)}`;
  }

  let audio;
  function bell() {
    try {
      audio ||= new AudioContext();
      audio.resume();
      const t = audio.currentTime;
      for (const [frequency, volume] of [[1568, 0.18], [2349, 0.07], [3136, 0.03]]) {
        const tone = audio.createOscillator();
        const gain = audio.createGain();
        tone.frequency.value = frequency;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(volume, t + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
        tone.connect(gain).connect(audio.destination);
        tone.start(t);
        tone.stop(t + 1.5);
      }
    } catch { /* no sound device */ }
  }

  return { DOW, DOW_TR, MONTHS, pad, uid, esc, dateKey, fromKey, addDays, daysBetween, calendarStart,
    byWhen, upcoming, lastClear, shortLabel, clampLabel, parseTime, bell };
})();

if (typeof module !== 'undefined') module.exports = Lib;
