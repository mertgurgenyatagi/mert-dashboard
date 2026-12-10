/* Jump straight to an English Wikipedia article. Enter opens the top suggestion;
   with no suggestion, nothing happens. Never a results page. */
const Wiki = (() => {
  const input = document.getElementById('wiki-input');
  const list = document.getElementById('wiki-list');
  let found = [];     // suggestions for the text in `foundFor`
  let foundFor = '';
  let chosen = 0;
  let wait;

  async function suggest(query) {
    const url = 'https://en.wikipedia.org/w/api.php?action=opensearch&format=json&origin=*&namespace=0&limit=6&redirects=resolve&search='
      + encodeURIComponent(query);
    const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
    const [, titles, , links] = await response.json();
    return titles.map((title, i) => ({ title, link: links[i] }));
  }

  function draw() {
    list.innerHTML = found.map((a, i) =>
      `<li role="option" data-i="${i}" aria-selected="${i === chosen}">${Lib.esc(a.title)}</li>`).join('');
    show(found.length > 0);
  }

  function show(open) {
    list.hidden = !open;
    input.setAttribute('aria-expanded', open);
  }

  async function look() {
    const query = input.value.trim();
    if (!query) {
      found = [];
      foundFor = '';
      return draw();
    }
    try {
      const results = await suggest(query);
      if (input.value.trim() !== query) return; // typed on since; a newer lookup is coming
      found = results;
      foundFor = query;
      chosen = 0;
      draw();
    } catch { /* offline: no suggestions */ }
  }

  function go(article) {
    if (!article) return;
    window.open(article.link, '_blank', 'noopener');
    // This tab stays on the dashboard, so leave the box empty for next time.
    clearTimeout(wait);
    input.value = '';
    found = [];
    foundFor = '';
    draw();
  }

  input.addEventListener('input', () => {
    clearTimeout(wait);
    wait = setTimeout(look, 120);
  });

  input.addEventListener('keydown', async (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!found.length) return;
      chosen = (chosen + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % found.length;
      draw();
    } else if (e.key === 'Escape') {
      show(false);
    } else if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      const query = input.value.trim();
      if (!query) return;
      // Enter pressed before the suggestions arrived: fetch them first.
      if (foundFor !== query) {
        clearTimeout(wait);
        await look();
      }
      if (foundFor === query) go(found[chosen]);
    }
  });

  // mousedown, so the click lands before the input loses focus and closes the list
  list.addEventListener('mousedown', (e) => {
    e.preventDefault();
    const option = e.target.closest('[data-i]');
    if (option) go(found[option.dataset.i]);
  });
  input.addEventListener('blur', () => show(false));
  input.addEventListener('focus', () => show(found.length > 0 && foundFor === input.value.trim()));
})();
