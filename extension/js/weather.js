/* Today in Istanbul at three times of day, from Open-Meteo (free, no key). */
const Weather = (() => {
  const SOURCE = 'https://api.open-meteo.com/v1/forecast?latitude=41.0082&longitude=28.9784'
    + '&hourly=temperature_2m,apparent_temperature,weather_code,is_day'
    + '&daily=temperature_2m_max,temperature_2m_min'
    + '&timezone=Europe%2FIstanbul&forecast_days=1';

  const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());

  /* Weather codes (WMO) → icon and words. */
  const SKIES = {
    0: ['sun', 'Clear'], 1: ['sun', 'Mostly clear'], 2: ['cloud-sun', 'Partly cloudy'], 3: ['cloud', 'Cloudy'],
    45: ['fog', 'Fog'], 48: ['fog', 'Freezing fog'],
    51: ['drizzle', 'Light drizzle'], 53: ['drizzle', 'Drizzle'], 55: ['drizzle', 'Heavy drizzle'],
    56: ['drizzle', 'Icy drizzle'], 57: ['drizzle', 'Icy drizzle'],
    61: ['rain', 'Light rain'], 63: ['rain', 'Rain'], 65: ['rain', 'Heavy rain'],
    66: ['rain', 'Icy rain'], 67: ['rain', 'Icy rain'],
    71: ['snow', 'Light snow'], 73: ['snow', 'Snow'], 75: ['snow', 'Heavy snow'], 77: ['snow', 'Snow grains'],
    80: ['rain', 'Light showers'], 81: ['rain', 'Showers'], 82: ['rain', 'Heavy showers'],
    85: ['snow', 'Snow showers'], 86: ['snow', 'Snow showers'],
    95: ['thunder', 'Thunderstorm'], 96: ['thunder', 'Hailstorm'], 99: ['thunder', 'Hailstorm'],
  };
  const NIGHT = { sun: 'moon', 'cloud-sun': 'cloud-moon' };

  const degrees = (n) => `${Math.round(n)}°`;
  let fetching = false;
  let triedAt = 0;
  let failed = false;

  function render() {
    const saved = Store.get('weather');
    const data = saved?.date === today() ? saved : null; // yesterday's forecast is no use
    document.getElementById('wx-range').textContent = data ? `${degrees(data.hi)} / ${degrees(data.lo)}` : '';
    document.getElementById('wx-list').innerHTML = Store.settings().weatherHours.map((hour) => {
      const at = data?.hours[hour];
      let [icon, words] = at ? SKIES[at.code] || ['cloud', ''] : ['cloud', failed ? 'No connection' : 'Loading…'];
      if (at && !at.day) icon = NIGHT[icon] || icon;
      return `<li class="wx">
        <span class="wx-icon">${Icons.all[icon]}</span>
        <span class="wx-time">${Lib.pad(hour)}:00</span>
        <span class="wx-desc">${words}</span>
        <span class="wx-temp">${at ? degrees(at.temp) : '–'}</span>
        <span class="wx-feels"><small>feels</small>${at ? degrees(at.feels) : '–'}</span>
      </li>`;
    }).join('');
  }

  /* Fetches when the saved forecast is from another day or over half an hour old. */
  async function refresh() {
    const saved = Store.get('weather');
    const fresh = saved?.date === today() && Date.now() - saved.fetchedAt < 30 * 60e3;
    if (fresh || fetching || Date.now() - triedAt < 60e3) return;
    fetching = true;
    triedAt = Date.now();
    try {
      const response = await fetch(SOURCE, { signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { hourly, daily } = await response.json();
      failed = false;
      Store.set('weather', {
        date: daily.time[0],
        fetchedAt: Date.now(),
        hi: daily.temperature_2m_max[0],
        lo: daily.temperature_2m_min[0],
        hours: hourly.time.map((_, i) => ({ // one entry per hour from midnight
          temp: hourly.temperature_2m[i],
          feels: hourly.apparent_temperature[i],
          code: hourly.weather_code[i],
          day: hourly.is_day[i],
        })),
      });
    } catch (error) {
      failed = true;
      console.warn('No weather:', error.message);
    } finally {
      fetching = false;
      render();
    }
  }

  return { render, refresh };
})();
