// Week 12 homework (Friday) - weather dashboard with the Open-Meteo API
// search by city name OR by coordinates. useEffect fetches every time the place changes,
// with loading and error states (city not found, bad coordinates, rate limit, no connection).
// bonus: "Use my location" button.

// Open-Meteo weather codes -> words + an emoji
const CODES = {
  0: ['Clear sky', '☀️'], 1: ['Mainly clear', '🌤️'], 2: ['Partly cloudy', '⛅'], 3: ['Overcast', '☁️'],
  45: ['Fog', '🌫️'], 48: ['Freezing fog', '🌫️'], 51: ['Light drizzle', '🌦️'], 53: ['Drizzle', '🌦️'],
  55: ['Heavy drizzle', '🌧️'], 61: ['Light rain', '🌦️'], 63: ['Rain', '🌧️'], 65: ['Heavy rain', '🌧️'],
  71: ['Light snow', '🌨️'], 73: ['Snow', '❄️'], 75: ['Heavy snow', '❄️'], 80: ['Rain showers', '🌦️'],
  81: ['Rain showers', '🌧️'], 82: ['Violent showers', '⛈️'], 95: ['Thunderstorm', '⛈️'], 96: ['Thunderstorm, hail', '⛈️'],
};

function describe(code) {
  return CODES[code] || ['Unknown', '🌡️'];
}

function errorText(err) {
  if (err.message === 'Failed to fetch') return 'No internet connection. Check your network and try again.';
  return err.message;
}

function WeatherDashboard() {
  const [mode, setMode] = React.useState('city'); // 'city' or 'coords'
  const [cityInput, setCityInput] = React.useState('Seongnam');
  const [latInput, setLatInput] = React.useState('37.45');
  const [lonInput, setLonInput] = React.useState('127.13');
  // the place we actually show. changing it runs the effect below.
  const [place, setPlace] = React.useState({ type: 'city', name: 'Seongnam' });

  const [weather, setWeather] = React.useState(null);
  const [label, setLabel] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function load() {
      setLoading(true);
      setError('');
      try {
        let lat = place.lat;
        let lon = place.lon;
        let name = place.label || '';

        if (place.type === 'city') {
          const geo = await fetch(
            'https://geocoding-api.open-meteo.com/v1/search?count=1&name=' + encodeURIComponent(place.name),
            { signal }
          );
          if (geo.status === 429) throw new Error('Too many requests. Wait a minute and try again.');
          const geoData = await geo.json();
          if (!geoData.results || geoData.results.length === 0) {
            throw new Error('City "' + place.name + '" was not found.');
          }
          const r = geoData.results[0];
          lat = r.latitude;
          lon = r.longitude;
          name = r.name + (r.country ? ', ' + r.country : '');
        }

        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
            '&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
          { signal }
        );
        if (res.status === 429) throw new Error('Too many requests. Wait a minute and try again.');
        if (!res.ok) throw new Error('The weather service answered with ' + res.status + '.');
        const data = await res.json();

        setWeather(data.current);
        setLabel(name || lat + ', ' + lon);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setWeather(null);
        setError(errorText(err));
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [place]);

  function searchCity(e) {
    e.preventDefault();
    if (cityInput.trim() === '') {
      setError('Type a city name first.');
      return;
    }
    setPlace({ type: 'city', name: cityInput.trim() });
  }

  function searchCoords(e) {
    e.preventDefault();
    const lat = Number(latInput);
    const lon = Number(lonInput);
    if (latInput === '' || lonInput === '' || isNaN(lat) || isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      setError('Bad coordinates: latitude must be -90 to 90 and longitude -180 to 180.');
      return;
    }
    setPlace({ type: 'coords', lat, lon });
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setError('This browser cannot share its location.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(2);
        const lon = pos.coords.longitude.toFixed(2);
        setLatInput(lat);
        setLonInput(lon);
        setPlace({ type: 'coords', lat, lon, label: 'My location' });
      },
      () => setError('Location permission was denied.')
    );
  }

  const [desc, icon] = weather ? describe(weather.weather_code) : ['', ''];

  return (
    <main className="wrap">
      <a className="back" href="../index.html">← Week 12</a>
      <h1>Weather now</h1>

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={mode === 'city'} className={mode === 'city' ? 'on' : ''} onClick={() => setMode('city')}>By city</button>
        <button role="tab" aria-selected={mode === 'coords'} className={mode === 'coords' ? 'on' : ''} onClick={() => setMode('coords')}>By coordinates</button>
      </div>

      {mode === 'city' ? (
        <form className="search" onSubmit={searchCity}>
          <input value={cityInput} onChange={(e) => setCityInput(e.target.value)} aria-label="City name" placeholder="City name" />
          <button type="submit">Search</button>
        </form>
      ) : (
        <form className="search" onSubmit={searchCoords}>
          <input value={latInput} onChange={(e) => setLatInput(e.target.value)} aria-label="Latitude" placeholder="Latitude" />
          <input value={lonInput} onChange={(e) => setLonInput(e.target.value)} aria-label="Longitude" placeholder="Longitude" />
          <button type="submit">Search</button>
        </form>
      )}
      <button className="locate" onClick={useMyLocation}>📍 Use my location</button>

      <section className="panel" aria-live="polite">
        {loading && <p className="loading">Loading weather...</p>}
        {!loading && error && <p className="error">⚠️ {error}</p>}
        {!loading && !error && weather && (
          <>
            <p className="place">{label}</p>
            <div className="big">
              <span className="icon" aria-hidden="true">{icon}</span>
              <span className="temp">{Math.round(weather.temperature_2m)}°C</span>
            </div>
            <p className="desc">{desc}</p>
            <div className="facts">
              <div><small>Feels like</small><b>{Math.round(weather.apparent_temperature)}°C</b></div>
              <div><small>Wind</small><b>{weather.wind_speed_10m} km/h</b></div>
              <div><small>Humidity</small><b>{weather.relative_humidity_2m}%</b></div>
            </div>
          </>
        )}
      </section>
      <p className="credit">Data: Open-Meteo.com</p>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<WeatherDashboard />);
