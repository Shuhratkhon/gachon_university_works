// P3 - contact form with validation
// one handleChange for all fields, e.preventDefault() stops the reload,
// errors are checked on submit and shown next to each field.
// empty errors object = valid -> thank-you message and the form resets.

const blank = { name: '', email: '', message: '' };

function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Name is required.';
  if (!v.email.trim()) errors.email = 'Email is required.';
  else if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = 'This email does not look right.';
  if (v.message.trim().length < 10) errors.message = 'Write at least 10 characters.';
  return errors;
}

function ContactForm() {
  const [values, setValues] = React.useState(blank);
  const [errors, setErrors] = React.useState({});
  const [sentTo, setSentTo] = React.useState('');

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSentTo(values.name);
      setValues(blank);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {sentTo && <p className="ok">Thanks, {sentTo}! I will write back soon.</p>}
      <label>Name<br /><input name="name" value={values.name} onChange={handleChange} /></label>
      {errors.name && <div className="err">{errors.name}</div>}
      <br />
      <label>Email<br /><input name="email" value={values.email} onChange={handleChange} /></label>
      {errors.email && <div className="err">{errors.email}</div>}
      <br />
      <label>Message<br /><textarea name="message" rows="3" value={values.message} onChange={handleChange} /></label>
      {errors.message && <div className="err">{errors.message}</div>}
      <br />
      <button type="submit">Send</button>
    </form>
  );
}

ReactDOM.createRoot(document.getElementById('p3')).render(<ContactForm />);
