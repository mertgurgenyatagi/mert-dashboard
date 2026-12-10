/* The nine round bookmarks. A click opens the site in a new tab; the pencil that shows
   on hover, or a right click, changes the circle where it is. */
const Bookmarks = (() => {
  const list = document.getElementById('bookmarks');
  let topSites = Store.get('topSites');

  function circle(b) {
    const logo = b.icon && b.icon !== 'auto' ? b.icon : Sites.logoFor(b.url);
    if (logo && Icons.all[logo]) {
      return `<span class="bm-icon" style="color: ${Icons.BRANDS[logo].colour}">${Icons.all[logo]}</span>`;
    }
    // Otherwise the browser's own copy of the site's icon.
    if (globalThis.chrome?.runtime?.id) {
      const src = `${chrome.runtime.getURL('/_favicon/')}?pageUrl=${encodeURIComponent(b.url)}&size=64`;
      return `<span class="bm-icon"><img src="${Lib.esc(src)}" alt="" draggable="false"></span>`;
    }
    return `<span class="bm-icon"><b class="bm-letter">${Lib.esc([...b.name][0]?.toUpperCase() || '?')}</b></span>`;
  }

  let shown = []; // what the nine circles hold right now

  function item(b, i) {
    if (b?.url) {
      return `<li data-i="${i}">
        <a class="bm" href="${Lib.esc(b.url)}" target="_blank" rel="noopener" title="${Lib.esc(b.name)}">${circle(b)}<span class="bm-label">${Lib.esc(b.name)}</span></a>
        <button class="bm-edit" type="button" data-edit title="Change" aria-label="Change ${Lib.esc(b.name)}">${Icons.all.pencil}</button>
      </li>`;
    }
    // A circle emptied on purpose stays blank until the pointer is over it.
    return `<li data-i="${i}">
      <button class="bm is-empty${b ? ' is-blank' : ''}" type="button" data-edit title="Add a bookmark" aria-label="Add a bookmark"><span class="bm-icon">${Icons.all.plus}</span><span class="bm-label">Add</span></button>
    </li>`;
  }

  function draw() {
    shown = Sites.slots(topSites);
    list.innerHTML = shown.map(item).join('');
  }

  function edit(li) {
    const i = Number(li.dataset.i);
    Dialogs.editBookmark(i, shown[i]);
  }

  list.addEventListener('click', (e) => {
    if (e.target.closest('[data-edit]')) edit(e.target.closest('li'));
  });
  list.addEventListener('contextmenu', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    e.preventDefault();
    edit(li);
  });

  async function render() {
    draw();
    const latest = await Sites.mostVisited();
    if (JSON.stringify(latest) !== JSON.stringify(topSites)) {
      topSites = latest;
      draw();
    }
  }

  return { render };
})();
