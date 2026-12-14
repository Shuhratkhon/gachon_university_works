// E12 - check my lab profile
// two fields kept in ONE state object. on submit it checks them
// and shows a simple message.

function LabProfile() {
  const [form, setForm] = React.useState({ name: '', studentId: '' });
  const [message, setMessage] = React.useState(null);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) setMessage({ ok: false, text: 'Please write your name.' });
    else if (!/^\d{9}$/.test(form.studentId)) setMessage({ ok: false, text: 'Student ID must be 9 digits.' });
    else setMessage({ ok: true, text: form.name + ' (' + form.studentId + ') is ready for the lab ✔' });
  }

  return (
    <form onSubmit={submit}>
      <label>Name<br /><input name="name" value={form.name} onChange={change} /></label><br />
      <label>Student ID<br /><input name="studentId" value={form.studentId} onChange={change} inputMode="numeric" /></label><br />
      <button type="submit" style={{ marginTop: 8 }}>Check</button>
      {message && <p className={message.ok ? 'ok' : 'err'}>{message.text}</p>}
    </form>
  );
}

ReactDOM.createRoot(document.getElementById('e12')).render(<LabProfile />);
