/* The nine round bookmarks. A click opens the site in this tab. */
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

  function draw() {
    list.innerHTML = Sites.slots(topSites).map((b) => (b
      ? `<li><a class="bm" href="${Lib.esc(b.url)}" title="${Lib.esc(b.name)}">${circle(b)}<span class="bm-label">${Lib.esc(b.name)}</span></a></li>`
      : `<li><a class="bm is-empty" href="settings.html#bookmarks" title="Add a bookmark"><span class="bm-icon">${Icons.all.plus}</span><span class="bm-label">Add</span></a></li>`
    )).join('');
  }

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
