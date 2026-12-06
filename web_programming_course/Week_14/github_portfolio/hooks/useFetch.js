// useFetch - my own hook for loading JSON
// gives back { data, loading, error } and cancels the request with AbortController
// when the url changes or the component goes away.
// (plain JS file, no JSX, so the browser can import it directly)

const { useState, useEffect } = window.React;

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (res.status === 404) throw new Error('Not found (404).');
        if (res.status === 403) throw new Error('GitHub rate limit reached (60 requests per hour). Try again later.');
        if (!res.ok) throw new Error('Request failed with status ' + res.status + '.');
        setData(await res.json());
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message === 'Failed to fetch' ? 'No internet connection.' : err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
