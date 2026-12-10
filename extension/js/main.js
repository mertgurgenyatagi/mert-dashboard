/* Starts every part, and keeps a tab that stays open up to date. */
(() => {
  Icons.inject(document);

  const themeButton = document.getElementById('theme-toggle');
  function drawThemeButton() {
    const dark = Store.settings().theme === 'dark';
    themeButton.innerHTML = Icons.all[dark ? 'sun' : 'moon'];
    themeButton.title = dark ? 'Switch to light' : 'Switch to dark';
    themeButton.setAttribute('aria-label', themeButton.title);
  }
  themeButton.addEventListener('click', () => {
    Store.saveSettings({ theme: Store.settings().theme === 'dark' ? 'light' : 'dark' });
    drawThemeButton();
  });

  const notes = document.getElementById('notes');
  const drawNotes = () => { if (document.activeElement !== notes) notes.value = Store.get('notes'); };
  notes.addEventListener('input', () => Store.set('notes', notes.value));

  drawThemeButton();
  drawNotes();
  Bookmarks.render();
  Picture.render();
  Picture.renderText();
  Weather.render();
  Weather.refresh();
  Tasks.render();
  Calendar.render();

  let day = new Date().toDateString();
  function tick() {
    if (new Date().toDateString() !== day) { // past midnight
      day = new Date().toDateString();
      Calendar.home();
      Weather.render();
    }
    Calendar.renderUpcoming(); // events drop off an hour after their time
    Tasks.refresh();           // the 8 a.m. clear-out
    Weather.refresh();
  }
  setInterval(tick, 15000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

  // Changes made in another tab or in settings.
  Store.onChange((key) => {
    if (key === 'settings') { drawThemeButton(); Weather.render(); Picture.renderText(); Calendar.render(); Tasks.refresh(); }
    if (key === 'tasks') Tasks.refresh();
    if (key === 'events') Calendar.render();
    if (key === 'notes') drawNotes();
    if (key === 'bigText') Picture.renderText();
    if (key === 'imageStamp') Picture.render();
    if (key === 'bookmarks' || key === 'blocked') Bookmarks.render();
    if (key === 'weather') Weather.render();
  });

  // Text sizes are measured, so measure again once the font is in and when the window changes.
  const refit = () => { Calendar.fit(); Picture.fit(); };
  document.fonts.ready.then(refit);
  addEventListener('resize', refit);

  // Coming back with the Back button can restore an old copy of the page.
  addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
})();
