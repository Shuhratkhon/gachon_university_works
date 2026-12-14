// P5 - video lecture challenge: course feedback form
// name, 9-digit student id (Gachon IDs have 9 digits), star rating, optional topic checkboxes and comments (max 300, live count).
// validated on submit, then it thanks the student by name.
// bonus: Submit is disabled while a required field is still empty.

const TOPICS = ['Components', 'useState', 'useEffect', 'Forms', 'Router'];

function FeedbackForm() {
  const [name, setName] = React.useState('');
  const [studentId, setStudentId] = React.useState('');
  const [rating, setRating] = React.useState(0);
  const [topics, setTopics] = React.useState([]);
  const [comments, setComments] = React.useState('');
  const [idError, setIdError] = React.useState('');
  const [thanks, setThanks] = React.useState('');

  const missing = !name.trim() || !studentId || rating === 0;

  function toggleTopic(t) {
    setTopics(topics.includes(t) ? topics.filter((x) => x !== t) : [...topics, t]);
  }

  function submit(e) {
    e.preventDefault();
    if (!/^\d{9}$/.test(studentId)) {
      setIdError('Student ID must be exactly 9 digits.');
      return;
    }
    setIdError('');
    console.log({ name, studentId, rating, topics, comments });
    setThanks(name.trim());
  }

  if (thanks) return <p className="ok">Thank you for your feedback, {thanks}! ⭐ {rating}/5</p>;

  return (
    <form onSubmit={submit}>
      <label>Name *<br /><input value={name} onChange={(e) => setName(e.target.value)} /></label><br />
      <label>Student ID (9 digits) *<br /><input value={studentId} onChange={(e) => setStudentId(e.target.value)} inputMode="numeric" /></label>
      {idError && <div className="err">{idError}</div>}
      <div style={{ margin: '8px 0' }}>
        Rating *{' '}
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            key={n}
            onClick={() => setRating(n)}
            aria-label={n + ' stars'}
            style={{ border: 'none', background: 'none', fontSize: 22, color: n <= rating ? '#f5b301' : '#334155', padding: 0 }}
          >
            ★
          </button>
        ))}
      </div>
      <div>
        {TOPICS.map((t) => (
          <label key={t} style={{ marginRight: 8 }}>
            <input type="checkbox" checked={topics.includes(t)} onChange={() => toggleTopic(t)} /> {t}
          </label>
        ))}
      </div>
      <label>Comments<br />
        <textarea rows="3" maxLength={300} value={comments} onChange={(e) => setComments(e.target.value)} style={{ width: '100%' }} />
      </label>
      <small>{comments.length} / 300</small><br />
      <button type="submit" disabled={missing}>Submit feedback</button>
    </form>
  );
}

ReactDOM.createRoot(document.getElementById('p5')).render(<FeedbackForm />);
