/* Shared mock data and markup for the design exhibition.
   Each design places [data-slot] elements and styles what this script puts in them. */
(function () {
  const TODAY = new Date(2026, 11, 10); // Thursday 10 December 2026, fixed for the mock-ups

  const DOW_TR = ['Pzt', 'Salı', 'Çrş', 'Perş', 'Cuma', 'Cts', 'Paz'];
  const DOW_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const d = (m, day) => new Date(2026, m - 1, day);
  const key = (dt) => `${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}`;
  const same = (a, b) => key(a) === key(b);
  const daysBetween = (a, b) => Math.round((b - a) / 86400000);

  const DATA = {
    city: 'Istanbul',
    bigText: 'don’t forget to write a song today idiot',
    notes: 'Song idea: open with the ferry horn\nBorrow an amp for Saturday\nCoffee filters, size 4',
    tasks: [
      { text: 'Do laundry', done: false },
      { text: 'Write a song', done: false },
      { text: 'Turn up the heating', done: true },
    ],
    // short: the calendar label, at most two words of five characters
    events: [
      { date: d(12, 3), name: 'Club meeting', short: 'club meet' },
      { date: d(12, 10), name: 'Film club 19:00', short: 'film club' },
      { date: d(12, 11), name: 'English class 14:00', short: 'eng class' },
      { date: d(12, 14), name: 'İTÜFK Portre Sunumu', short: 'itufk sunum' },
      { date: d(12, 16), name: 'Statistics exam', short: 'stat exam' },
      { date: d(12, 18), name: 'English class 14:00', short: 'eng class' },
      { date: d(12, 19), name: 'Dinner date', short: 'date' },
      { date: d(12, 22), name: 'Group project meeting', short: 'group meet' },
      { date: d(12, 28), name: 'Accounting exam', short: 'acct exam' },
    ],
    matches: [
      { date: d(12, 6), home: 'Man United', away: 'Aston Villa', score: [2, 1], comp: 'Premier League' },
      { date: d(12, 13), time: '19:00', home: 'Fenerbahçe', away: 'Galatasaray', comp: 'Süper Lig' },
      { date: d(12, 19), time: '18:00', home: 'Man United', away: 'Liverpool', comp: 'Premier League' },
    ],
    weather: {
      hi: 14, lo: 7,
      hours: [
        { time: '14:00', temp: 13, cond: 'cloud-sun', desc: 'Partly cloudy', rain: 10 },
        { time: '18:00', temp: 11, cond: 'rain', desc: 'Light rain', rain: 60 },
        { time: '23:00', temp: 8, cond: 'moon', desc: 'Clear', rain: 0 },
      ],
    },
    bookmarks: [
      { name: 'YouTube', icon: 'youtube', brand: '#FF0033', url: 'https://www.youtube.com' },
      { name: 'Claude', icon: 'claude', brand: '#D97757', url: 'https://claude.ai' },
      { name: 'WhatsApp', icon: 'whatsapp', brand: '#25D366', url: 'https://web.whatsapp.com' },
      { name: 'Instagram', icon: 'instagram', brand: '#E4405F', url: 'https://www.instagram.com' },
      { name: 'thisisf…', icon: 'gmail', brand: '#EA4335', url: 'https://mail.google.com/mail/u/0/' },
      { name: 'mert.gur…', icon: 'gmail', brand: '#EA4335', url: 'https://mail.google.com/mail/u/1/' },
      { name: 'Track plan', icon: 'music', brand: '#4C7DFF', url: 'https://claude.ai/artifact/FihK4RSExwrGa77s1UPqwT' },
      { name: 'Laundry', icon: 'shirt', brand: '#1FA2B8', url: 'https://claude.ai/artifact/7Uum8AhSn5rydGv2jKdMsP' },
      { name: 'GitHub', icon: 'github', brand: 'var(--gh, #181717)', url: 'https://github.com', auto: true },
    ],
    teams: {
      'Man United': ['#DA291C', '#FBE122', 'MUN'],
      'Aston Villa': ['#670E36', '#95BFE5', 'AVL'],
      'Fenerbahçe': ['#FFED00', '#163962', 'FB'],
      'Galatasaray': ['#A90432', '#FDB912', 'GS'],
      'Liverpool': ['#C8102E', '#00B2A9', 'LIV'],
    },
  };

  /* Icons. Brand marks from Simple Icons (CC0); the rest are stroke icons. */
  const fill = (p) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${p}"/></svg>`;
  const stroke = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONS = {
    youtube: fill('M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'),
    claude: fill('m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z'),
    whatsapp: fill('M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'),
    instagram: fill('M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'),
    gmail: fill('M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z'),
    github: fill('M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'),
    wikipedia: fill('M12.09 13.119c-.936 1.932-2.217 4.548-2.853 5.728-.616 1.074-1.127.931-1.532.029-1.406-3.321-4.293-9.144-5.651-12.409-.251-.601-.441-.987-.619-1.139-.181-.15-.554-.24-1.122-.271C.103 5.033 0 4.982 0 4.898v-.455l.052-.045c.924-.005 5.401 0 5.401 0l.051.045v.434c0 .119-.075.176-.225.176l-.564.031c-.485.029-.727.164-.727.436 0 .135.053.33.166.601 1.082 2.646 4.818 10.521 4.818 10.521l.136.046 2.411-4.81-.482-1.067-1.658-3.264s-.318-.654-.428-.872c-.728-1.443-.712-1.518-1.447-1.617-.207-.023-.313-.05-.313-.149v-.468l.06-.045h4.292l.113.037v.451c0 .105-.076.15-.227.15l-.308.047c-.792.061-.661.381-.136 1.422l1.582 3.252 1.758-3.504c.293-.64.233-.801.111-.947-.07-.084-.305-.22-.812-.24l-.201-.021c-.052 0-.098-.015-.145-.051-.045-.031-.067-.076-.067-.129v-.427l.061-.045c1.247-.008 4.043 0 4.043 0l.059.045v.436c0 .121-.059.178-.193.178-.646.03-.782.095-1.023.439-.12.186-.375.589-.646 1.039l-2.301 4.273-.065.135 2.792 5.712.17.048 4.396-10.438c.154-.422.129-.722-.064-.895-.197-.172-.346-.273-.857-.295l-.42-.016c-.061 0-.105-.014-.152-.045-.043-.029-.072-.075-.072-.119v-.436l.059-.045h4.961l.041.045v.437c0 .119-.074.18-.209.18-.648.03-1.127.18-1.443.421-.314.255-.557.616-.736 1.067 0 0-4.043 9.258-5.426 12.339-.525 1.007-1.053.917-1.503-.031-.571-1.171-1.773-3.786-2.646-5.71l.053-.036z'),
    music: stroke('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'),
    shirt: stroke('<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>'),
    'cloud-sun': stroke('<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>'),
    rain: stroke('<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>'),
    moon: stroke('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
    check: stroke('<path d="M20 6 9 17l-5-5"/>'),
    x: stroke('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
    plus: stroke('<path d="M12 5v14"/><path d="M5 12h14"/>'),
    image: stroke('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>'),
    search: stroke('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
    pin: stroke('<path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z"/><circle cx="12" cy="10" r="2.5"/>'),
  };

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const rel = (dt) => {
    const n = daysBetween(TODAY, dt);
    if (n === 0) return 'Today';
    if (n === 1) return 'Tomorrow';
    if (n === -1) return 'Yesterday';
    return n > 0 ? `In ${n} days` : `${-n} days ago`;
  };
  const short = (dt) => `${DOW_EN[dt.getDay()]} ${dt.getDate()} ${MON[dt.getMonth()]}`;

  /* ---------- renderers ---------- */
  const R = {};

  R.photo = (el) => {
    el.innerHTML = `<img class="photo" src="../shared/photo.jpg" alt="">
      <button class="img-change" type="button" aria-label="Change image">${ICONS.image}</button>`;
  };

  R.bigtext = (el) => {
    el.textContent = DATA.bigText;
    el.setAttribute('contenteditable', 'true');
    el.setAttribute('spellcheck', 'false');
  };

  R.weather = (el) => {
    el.innerHTML = DATA.weather.hours.map((h) => `
      <li class="wx" data-cond="${h.cond}" style="--t:${h.temp}">
        <span class="wx-time">${h.time}</span>
        <span class="wx-icon">${ICONS[h.cond]}</span>
        <span class="wx-temp">${h.temp}°</span>
        <span class="wx-desc">${h.desc}</span>
        <span class="wx-rain">${h.rain}%</span>
      </li>`).join('');
  };

  R.calendar = (el) => {
    const start = new Date(TODAY);
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 7); // Monday of last week
    const evByDay = {};
    DATA.events.forEach((e) => { (evByDay[key(e.date)] ||= []).push(e); });
    let head = DOW_TR.map((n, i) => `<div class="cal-dow${i > 4 ? ' is-weekend' : ''}">${n}</div>`).join('');
    let cells = '';
    for (let i = 0; i < 35; i++) {
      const dt = new Date(start); dt.setDate(start.getDate() + i);
      const evs = evByDay[key(dt)] || [];
      const cls = ['cal-day'];
      if (dt < TODAY && !same(dt, TODAY)) cls.push('is-past');
      if (same(dt, TODAY)) cls.push('is-today');
      if (dt.getMonth() !== TODAY.getMonth()) cls.push('is-other');
      if (i % 7 > 4) cls.push('is-weekend');
      if (evs.length) cls.push('has-event');
      if (dt.getDate() === 1) cls.push('is-first');
      cells += `<div class="${cls.join(' ')}"><span class="n">${dt.getDate()}</span>${dt.getDate() === 1 ? `<span class="cal-mon">${MON[dt.getMonth()]}</span>` : ''}${evs.map((e) => `<span class="cal-ev">${esc(el.dataset.labels === 'short' ? e.short : e.name)}</span>`).join('')}</div>`;
    }
    el.innerHTML = `<div class="cal-head">${head}</div><div class="cal-grid">${cells}</div>`;
  };

  R.events = (el) => {
    const limit = +el.dataset.limit || 99;
    el.innerHTML = DATA.events.filter((e) => daysBetween(TODAY, e.date) >= 0).slice(0, limit).map((e) => `
      <li class="ev${same(e.date, TODAY) ? ' is-today' : ''}">
        <span class="ev-date"><span class="ev-dow">${DOW_EN[e.date.getDay()]}</span><span class="ev-d">${e.date.getDate()}</span><span class="ev-m">${MON[e.date.getMonth()]}</span></span>
        <span class="ev-name">${esc(e.name)}</span>
        <span class="ev-rel">${rel(e.date)}</span>
        <button class="x" type="button" aria-label="Delete event">${ICONS.x}</button>
      </li>`).join('');
  };

  let audio;
  const bell = () => {
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      const t = audio.currentTime;
      [[1568, 0.18], [2349, 0.07], [3136, 0.03]].forEach(([f, v]) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 1.5);
      });
    } catch (e) { /* no audio */ }
  };

  R.tasks = (el) => {
    const draw = () => {
      const list = [...DATA.tasks.filter((t) => !t.done), ...DATA.tasks.filter((t) => t.done)];
      el.innerHTML = list.map((t) => `
        <li class="task${t.done ? ' is-done' : ''}" data-i="${DATA.tasks.indexOf(t)}">
          <button class="tick" type="button" aria-label="${t.done ? 'Untick' : 'Tick'} ${esc(t.text)}" aria-pressed="${t.done}">${ICONS.check}</button>
          <span class="task-text" contenteditable="true" spellcheck="false">${esc(t.text)}</span>
          <button class="x" type="button" aria-label="Delete task">${ICONS.x}</button>
        </li>`).join('') + `
        <li class="task task-add"><span class="tick" aria-hidden="true">${ICONS.plus}</span><input class="task-input" type="text" placeholder="Add a task" aria-label="Add a task"></li>`;
    };
    draw();
    el.addEventListener('click', (e) => {
      const li = e.target.closest('.task'); if (!li || li.classList.contains('task-add')) return;
      const t = DATA.tasks[+li.dataset.i];
      if (e.target.closest('.tick')) { t.done = !t.done; if (t.done) bell(); draw(); }
      if (e.target.closest('.x')) { DATA.tasks.splice(+li.dataset.i, 1); draw(); }
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.classList.contains('task-input') && e.target.value.trim()) {
        DATA.tasks.push({ text: e.target.value.trim(), done: false }); draw();
        el.querySelector('.task-input').focus();
      }
    });
  };

  R.matches = (el) => {
    const crest = (t) => { const [a, b] = DATA.teams[t]; return `<i class="crest" style="--c1:${a};--c2:${b}"></i>`; };
    const team = (t) => el.dataset.names === 'short'
      ? `<span class="m-team" title="${t}">${DATA.teams[t][2]}</span>`
      : `<span class="m-team">${t}</span>`;
    el.innerHTML = DATA.matches.map((m) => {
      const played = !!m.score;
      const q = encodeURIComponent(`${m.home} vs ${m.away} ${m.date.getDate()} ${MONTH[m.date.getMonth()]} ${m.date.getFullYear()}`);
      return `<li><a class="m ${played ? 'is-played' : 'is-next'}" href="https://www.google.com/search?q=${q}">
        <span class="m-when"><span class="m-date">${short(m.date)}</span><span class="m-rel">${played ? 'Full time' : rel(m.date)}</span></span>
        <span class="m-home">${crest(m.home)}${team(m.home)}</span>
        <span class="m-mid">${played ? `<b>${m.score[0]}</b><span class="m-dash">–</span><b>${m.score[1]}</b>` : `<span class="m-time">${m.time}</span>`}</span>
        <span class="m-away">${team(m.away)}${crest(m.away)}</span>
        <span class="m-comp">${m.comp}</span>
      </a></li>`;
    }).join('');
  };

  R.bookmarks = (el) => {
    el.innerHTML = DATA.bookmarks.map((b) => `
      <li><a class="bm${b.auto ? ' is-auto' : ''}" href="${b.url}" style="--brand:${b.brand}" title="${esc(b.name)}${b.auto ? ' (most visited)' : ''}">
        <span class="bm-icon">${ICONS[b.icon]}</span>
        <span class="bm-label">${esc(b.name)}</span>
      </a></li>`).join('');
  };

  R.wiki = (el) => {
    el.innerHTML = `<span class="wiki-w">${ICONS.wikipedia}</span><input class="wiki-input" type="text" placeholder="${esc(el.dataset.placeholder || 'Go to a Wikipedia article')}" aria-label="Go to a Wikipedia article"><kbd class="wiki-kbd">↵</kbd>`;
    el.querySelector('input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.value.trim()) {
        location.href = 'https://en.wikipedia.org/wiki/Special:Search?go=Go&search=' + encodeURIComponent(e.target.value.trim());
      }
    });
  };

  R.notes = (el) => {
    el.innerHTML = `<textarea class="notes-area" spellcheck="false" aria-label="Notes">${esc(DATA.notes)}</textarea>`;
  };

  const TEXT = {
    month: MONTH[TODAY.getMonth()],
    year: TODAY.getFullYear(),
    city: DATA.city,
    hi: DATA.weather.hi + '°',
    lo: DATA.weather.lo + '°',
    now: DATA.weather.hours[0].temp + '°',
    nowDesc: DATA.weather.hours[0].desc,
  };

  /* Nothing scrolls: hide list rows that don't fit whole inside their panel. */
  const fit = () => {
    document.querySelectorAll('[data-slot="events"]').forEach((ul) => {
      const box = ul.closest('section') || ul.parentElement;
      const rows = [...ul.children];
      rows.forEach((li) => { li.hidden = false; });
      const limit = box.getBoundingClientRect().bottom - parseFloat(getComputedStyle(box).paddingBottom) + 1;
      rows.forEach((li) => { if (li.getBoundingClientRect().bottom > limit) li.hidden = true; });
    });
  };

  window.DASH = { DATA, ICONS, TODAY, render: R, fit };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-slot]').forEach((el) => R[el.dataset.slot] && R[el.dataset.slot](el));
    document.querySelectorAll('[data-text]').forEach((el) => { el.textContent = TEXT[el.dataset.text]; });
    document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = ICONS[el.dataset.icon]; });
    fit();
    if (document.fonts) { document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }
    window.addEventListener('load', fit);
    window.addEventListener('resize', fit);
  });
})();
