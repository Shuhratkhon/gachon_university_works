// S2 - study guide: fetch a post on mount and show its title or an error
// loading, error and data are separate states, res.ok is checked,
// and the request is aborted in the cleanup.
// the buttons let me load another post or try a broken address to see the error.

function Post({ url }) {
  const [post, setPost] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('HTTP error ' + res.status);
        return res.json();
      })
      .then((data) => {
        setPost(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [url]);

  if (loading) return <p>Loading post...</p>;
  if (error) return <p className="err">Could not load the post: {error}</p>;
  return (
    <div>
      <p style={{ margin: 0 }}><b>#{post.id}: {post.title}</b></p>
      <p style={{ margin: '4px 0 0', fontSize: 13 }}>{post.body}</p>
    </div>
  );
}

function App() {
  const base = 'https://jsonplaceholder.typicode.com/posts/';
  const [url, setUrl] = React.useState(base + '1');

  return (
    <div>
      <button onClick={() => setUrl(base + '1')}>Post 1</button>
      <button onClick={() => setUrl(base + '5')}>Post 5</button>
      <button onClick={() => setUrl(base + '9999')}>Broken (404)</button>
      <div style={{ marginTop: 10 }}>
        <Post url={url} />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('s2')).render(<App />);
