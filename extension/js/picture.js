/* The image, changed with the button in its corner, and the large text on it, changed by clicking it. */
const Picture = (() => {
  const photo = document.getElementById('photo');
  const empty = document.getElementById('photo-empty');
  const picker = document.getElementById('photo-file');
  const text = document.getElementById('bigtext');
  let shownUrl;

  async function render() {
    const blob = await Store.image().catch(() => null);
    if (shownUrl) URL.revokeObjectURL(shownUrl);
    shownUrl = blob ? URL.createObjectURL(blob) : null;
    if (shownUrl) photo.src = shownUrl;
    photo.hidden = !shownUrl;
    empty.hidden = Boolean(shownUrl);
  }

  /* Long text gets smaller until it fits on the image. */
  function fit() {
    text.style.fontSize = '';
    const room = text.closest('.hero').clientHeight - 70;
    let size = parseFloat(getComputedStyle(text).fontSize);
    while (text.offsetHeight > room && size > 16) text.style.fontSize = `${--size}px`;
  }

  function renderText() {
    if (document.activeElement !== text) text.textContent = Store.get('bigText');
    fit();
  }

  document.getElementById('photo-change').addEventListener('click', () => picker.click());
  picker.addEventListener('change', async () => {
    const file = picker.files[0];
    picker.value = '';
    if (!file) return;
    await Store.setImage(file);
    render();
  });

  text.addEventListener('input', () => {
    Store.set('bigText', text.innerText.trim());
    fit();
  });
  text.addEventListener('keydown', (e) => {
    // Enter finishes; Shift+Enter starts a new line
    if ((e.key === 'Enter' && !e.shiftKey && !e.isComposing) || e.key === 'Escape') {
      e.preventDefault();
      text.blur();
    }
  });
  text.addEventListener('blur', () => {
    const value = text.innerText.trim();
    text.textContent = value; // also clears the stray line break an emptied box keeps
    Store.set('bigText', value);
    fit();
  });

  return { render, renderText, fit };
})();
