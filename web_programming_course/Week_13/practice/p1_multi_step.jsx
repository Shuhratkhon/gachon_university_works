// P1 - code challenge: multi-step registration
// step 1 personal info, step 2 account, step 3 preferences + review.
// one state object holds everything, so going back never loses data.
// Next stays disabled until the step is valid. Final submit logs the whole object.

const empty = { fullName: '', email: '', username: '', password: '', theme: 'dark', newsletter: false };

function getErrors(form, step) {
  const e = {};
  if (step === 1) {
    if (form.fullName.trim().length < 2) e.fullName = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email.';
  }
  if (step === 2) {
    if (!/^[a-z0-9_]{4,}$/i.test(form.username)) e.username = 'At least 4 letters, numbers or _.';
    if (form.password.length < 8) e.password = 'At least 8 characters.';
  }
  return e;
}

function MultiStep() {
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState(empty);
  const [done, setDone] = React.useState(false);

  const errors = getErrors(form, step);
  const valid = Object.keys(errors).length === 0;

  function change(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  function submit() {
    console.log('Registration:', form);
    setDone(true);
  }

  if (done) {
    return (
      <div>
        <p className="ok">✔ Welcome, {form.fullName}! (the full object is in the console)</p>
        <button onClick={() => { setForm(empty); setStep(1); setDone(false); }}>Start again</button>
      </div>
    );
  }

  return (
    <div>
      <p><b>Step {step} of 3</b></p>
      <progress value={step} max="3" style={{ width: '100%' }}></progress>

      {step === 1 && (
        <div>
          <label>Full name<br /><input name="fullName" value={form.fullName} onChange={change} /></label>
          {form.fullName && errors.fullName && <div className="err">{errors.fullName}</div>}
          <br />
          <label>Email<br /><input name="email" value={form.email} onChange={change} /></label>
          {form.email && errors.email && <div className="err">{errors.email}</div>}
        </div>
      )}

      {step === 2 && (
        <div>
          <label>Username<br /><input name="username" value={form.username} onChange={change} /></label>
          {form.username && errors.username && <div className="err">{errors.username}</div>}
          <br />
          <label>Password<br /><input type="password" name="password" value={form.password} onChange={change} /></label>
          {form.password && errors.password && <div className="err">{errors.password}</div>}
        </div>
      )}

      {step === 3 && (
        <div>
          <label>Theme{' '}
            <select name="theme" value={form.theme} onChange={change}>
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </label>
          <br />
          <label><input type="checkbox" name="newsletter" checked={form.newsletter} onChange={change} /> Send me the newsletter</label>
          <h4 style={{ marginBottom: 4 }}>Review</h4>
          <ul style={{ marginTop: 0 }}>
            <li>{form.fullName} · {form.email}</li>
            <li>@{form.username} · password {'•'.repeat(form.password.length)}</li>
            <li>{form.theme} theme · newsletter {form.newsletter ? 'yes' : 'no'}</li>
          </ul>
        </div>
      )}

      <div style={{ marginTop: 10 }}>
        <button onClick={() => setStep(step - 1)} disabled={step === 1}>← Previous</button>
        {step < 3 ? (
          <button onClick={() => setStep(step + 1)} disabled={!valid}>Next →</button>
        ) : (
          <button onClick={submit}>Create account</button>
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('p1')).render(<MultiStep />);
