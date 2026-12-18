/* The to-do list: add, edit, drag to reorder, tick, delete, and empty at 8 a.m. */
const Tasks = (() => {
  const list = document.getElementById('tasks');
  const input = document.getElementById('task-input');
  let shown = '';     // what's on screen, to spot changes
  let moving = null;  // timer for a ticked task about to move

  /* Everything typed before the last clear-out is gone for good, ticked or not. */
  function load() {
    const all = Store.get('tasks');
    const cut = Lib.lastClear(new Date(), Store.settings().clearHour);
    const kept = all.filter((t) => t.created >= cut);
    if (kept.length !== all.length) Store.set('tasks', kept);
    return kept;
  }

  /* Saved order is always: still to do, then done. */
  const save = (tasks) => Store.set('tasks', [...tasks.filter((t) => !t.done), ...tasks.filter((t) => t.done)]);

  const row = (t) => `
    <li class="task${t.done ? ' is-done' : ''}" data-id="${t.id}">
      <button class="tick" type="button" aria-label="${t.done ? 'Untick' : 'Tick'}" aria-pressed="${t.done}">${Icons.all.check}</button>
      <span class="task-text" spellcheck="false">${Lib.esc(t.text)}</span>
      <button class="x" type="button" aria-label="Delete task">${Icons.all.x}</button>
    </li>`;

  /* With `slide`, rows travel from where they were to where they now are. */
  function render({ slide = false } = {}) {
    const before = new Map([...list.children].map((li) => [li.dataset.id, li.getBoundingClientRect().top]));
    const tasks = load();
    shown = JSON.stringify(tasks);
    list.innerHTML = tasks.map(row).join('');
    if (!slide) return;
    for (const li of list.children) {
      const travelled = before.get(li.dataset.id) - li.getBoundingClientRect().top;
      if (travelled) {
        li.animate([{ transform: `translateY(${travelled}px)` }, { transform: 'none' }],
          { duration: 500, easing: 'cubic-bezier(.45, 0, .2, 1)' });
      }
    }
  }

  /* Redraws only if the list changed underneath us, such as at 8 a.m. */
  function refresh() {
    const busy = list.querySelector('[contenteditable], .is-dragging');
    if (!busy && JSON.stringify(load()) !== shown) render();
  }

  function toggle(li) {
    const tasks = load();
    const i = tasks.findIndex((t) => t.id === li.dataset.id);
    if (i < 0) return render();
    const [task] = tasks.splice(i, 1);
    task.done = !task.done;
    // A ticked task goes to the very bottom; an unticked one to the end of what's left.
    tasks.push(task);
    save(tasks);
    if (task.done && Store.settings().sound) Lib.bell();
    li.classList.toggle('is-done', task.done);
    // let the tick register before the row moves
    clearTimeout(moving);
    moving = setTimeout(() => render({ slide: true }), 350);
  }

  function edit(li, x, y) {
    const text = li.querySelector('.task-text');
    const before = text.textContent;
    text.contentEditable = 'plaintext-only';
    text.focus();
    const caret = document.caretRangeFromPoint?.(x, y); // put the cursor where the click was
    if (caret && text.contains(caret.startContainer)) getSelection().setBaseAndExtent(caret.startContainer, caret.startOffset, caret.startContainer, caret.startOffset);

    text.onkeydown = (e) => {
      if (e.key === 'Escape') text.textContent = before;
      if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); text.blur(); }
    };
    text.onblur = () => {
      text.onblur = null;
      text.removeAttribute('contenteditable');
      const value = text.textContent.replace(/\s+/g, ' ').trim();
      const tasks = load();
      const task = tasks.find((t) => t.id === li.dataset.id);
      if (task && value) task.text = value;
      save(value ? tasks : tasks.filter((t) => t !== task)); // emptied: delete it
      shown = JSON.stringify(load());
      // Change just this row: redrawing now would swallow the click that took the focus away.
      if (value) text.textContent = value;
      else li.remove();
    };
  }

  list.addEventListener('click', (e) => {
    const li = e.target.closest('.task');
    if (!li) return;
    if (e.target.closest('.tick')) toggle(li);
    if (e.target.closest('.x')) {
      Store.set('tasks', load().filter((t) => t.id !== li.dataset.id));
      render();
    }
  });

  /* Press and move to reorder; press and let go on the words to edit them. */
  list.addEventListener('pointerdown', (down) => {
    const li = down.target.closest('.task');
    if (!li || down.button !== 0 || down.target.closest('button') || down.target.isContentEditable) return;
    down.preventDefault(); // no text selection while dragging
    document.activeElement?.blur();
    const grab = down.clientY - li.getBoundingClientRect().top;
    let dragging = false;
    // Done tasks stay below the others, so a row only trades places within its own group.
    const peer = (el) => (el && el.classList.contains('is-done') === li.classList.contains('is-done') ? el : null);
    const middle = (el) => el.getBoundingClientRect().top + el.offsetHeight / 2;

    const move = (e) => {
      if (!dragging && Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) < 5) return;
      dragging = true;
      li.classList.add('is-dragging');
      li.style.transform = '';
      const top = e.clientY - grab;
      let other;
      while ((other = peer(li.previousElementSibling)) && top < middle(other)) list.insertBefore(li, other);
      while ((other = peer(li.nextElementSibling)) && top + li.offsetHeight > middle(other)) list.insertBefore(other, li);
      li.style.transform = `translateY(${top - li.getBoundingClientRect().top}px)`;
    };

    const up = (e) => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      if (dragging) {
        const order = [...list.children].map((el) => el.dataset.id);
        save(load().sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)));
        render();
      } else if (e.type === 'pointerup' && down.target.closest('.task-text')) {
        edit(li, e.clientX, e.clientY);
      }
    };

    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing) return;
    const text = input.value.trim();
    if (!text) return;
    save([...load(), { id: Lib.uid(), text, done: false, created: Date.now() }]);
    input.value = '';
    render();
    // on a long list, make sure the new one is in view
    [...list.querySelectorAll('.task:not(.is-done)')].at(-1)?.scrollIntoView({ block: 'nearest' });
  });

  /* Every task, ticked or not, as plain text: one to a line. */
  const copy = document.getElementById('task-copy');
  let copied;
  copy.addEventListener('click', async () => {
    await navigator.clipboard.writeText(load().map((t) => t.text).join('\n'));
    copy.innerHTML = Icons.all.check; // says it worked, then goes back
    clearTimeout(copied);
    copied = setTimeout(() => { copy.innerHTML = Icons.all.copy; }, 1200);
  });

  /* The list can be made big, over the right side of the page. Only this tab, and only until
     it's shrunk again: nothing is saved, so every new tab opens as usual. */
  const section = list.closest('.todo');
  const grow = document.getElementById('task-grow');
  const isBig = () => section.classList.contains('is-big');
  function setBig(big) {
    const apply = () => {
      section.classList.toggle('is-big', big);
      grow.innerHTML = Icons.all[big ? 'shrink' : 'grow'];
      grow.title = big ? 'Back to the dashboard' : 'Make the list bigger';
      grow.setAttribute('aria-label', grow.title);
      grow.setAttribute('aria-pressed', big);
    };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !still) document.startViewTransition(apply);
    else apply();
  }
  grow.addEventListener('click', () => setBig(!isBig()));
  // Escape shrinks it, unless it was cancelling an edit to a task.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isBig() && !e.defaultPrevented) setBig(false);
  });

  return { render, refresh };
})();
