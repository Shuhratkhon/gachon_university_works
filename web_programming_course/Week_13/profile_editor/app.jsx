// Week 13 homework - student profile editor (controlled components)
// name, student id (exactly 9 digits, like Gachon IDs), major (dropdown), year (radio buttons),
// bio with a live counter (under 200), photo with a preview. Everything is required.
// a valid submit shows a profile card.
// stretch goal: skills as tags (Enter adds one, × removes it)

const MAJORS = ['Computer Engineering', 'Software', 'Artificial Intelligence', 'Business', 'Design'];
const BIO_MAX = 200;

const start = { name: '', studentId: '', major: '', year: '', bio: '', photo: '', skills: [] };

function check(p) {
  const e = {};
  if (p.name.trim().length < 2) e.name = 'Please write your name.';
  if (!/^\d{9}$/.test(p.studentId)) e.studentId = 'Student ID must be exactly 9 digits.';
  if (!p.major) e.major = 'Choose your major.';
  if (!p.year) e.year = 'Choose your year.';
  if (!p.bio.trim()) e.bio = 'Write a short bio.';
  else if (p.bio.length >= BIO_MAX) e.bio = 'The bio must be under ' + BIO_MAX + ' characters.';
  if (!p.photo) e.photo = 'Add a photo.';
  if (p.skills.length === 0) e.skills = 'Add at least one skill.';
  return e;
}

function Field({ label, error, id, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="error" id={id + '-error'}>{error}</p>}
    </div>
  );
}

function ProfileCard({ profile, onEdit }) {
  return (
    <article className="preview">
      <img src={profile.photo} alt={profile.name} />
      <h2>{profile.name}</h2>
      <p className="meta">{profile.major} · {profile.year} year · {profile.studentId}</p>
      <p>{profile.bio}</p>
      <div className="tags">{profile.skills.map((s) => <span key={s}>{s}</span>)}</div>
      <button onClick={onEdit}>Edit profile</button>
    </article>
  );
}

function ProfileEditor() {
  const [profile, setProfile] = React.useState(start);
  const [skillText, setSkillText] = React.useState('');
  const [errors, setErrors] = React.useState({});
  const [saved, setSaved] = React.useState(false);

  function update(e) {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  }

  function choosePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors({ ...errors, photo: 'That file is not an image.' });
      return;
    }
    setProfile({ ...profile, photo: URL.createObjectURL(file) });
  }

  function skillKey(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault(); // Enter should add a tag, not submit the form
    const skill = skillText.trim();
    if (skill && !profile.skills.includes(skill)) {
      setProfile({ ...profile, skills: [...profile.skills, skill] });
    }
    setSkillText('');
  }

  function removeSkill(skill) {
    setProfile({ ...profile, skills: profile.skills.filter((s) => s !== skill) });
  }

  function submit(e) {
    e.preventDefault();
    const found = check(profile);
    setErrors(found);
    if (Object.keys(found).length === 0) setSaved(true);
  }

  if (saved) return <ProfileCard profile={profile} onEdit={() => setSaved(false)} />;

  return (
    <form className="editor" onSubmit={submit} noValidate>
      <a className="back" href="../index.html">← Week 13</a>
      <h1>Edit your profile</h1>

      <Field label="Full name" id="name" error={errors.name}>
        <input id="name" name="name" value={profile.name} onChange={update} aria-invalid={!!errors.name} />
      </Field>

      <Field label="Student ID (9 digits)" id="studentId" error={errors.studentId}>
        <input id="studentId" name="studentId" inputMode="numeric" maxLength={9} value={profile.studentId}
               onChange={update} aria-invalid={!!errors.studentId} />
      </Field>

      <Field label="Major" id="major" error={errors.major}>
        <select id="major" name="major" value={profile.major} onChange={update} aria-invalid={!!errors.major}>
          <option value="">-- choose --</option>
          {MAJORS.map((m) => <option key={m}>{m}</option>)}
        </select>
      </Field>

      <fieldset className="field">
        <legend>Year</legend>
        <div className="radios">
          {['1st', '2nd', '3rd', '4th'].map((y) => (
            <label key={y}>
              <input type="radio" name="year" value={y} checked={profile.year === y} onChange={update} /> {y}
            </label>
          ))}
        </div>
        {errors.year && <p className="error">{errors.year}</p>}
      </fieldset>

      <Field label="Bio" id="bio" error={errors.bio}>
        <textarea id="bio" name="bio" rows="4" value={profile.bio} onChange={update} aria-invalid={!!errors.bio} />
        <small className={profile.bio.length >= BIO_MAX ? 'over' : ''}>{profile.bio.length} / {BIO_MAX - 1}</small>
      </Field>

      <Field label="Photo" id="photo" error={errors.photo}>
        <input id="photo" type="file" accept="image/*" onChange={choosePhoto} />
        {profile.photo && <img className="thumb" src={profile.photo} alt="Preview of your photo" />}
      </Field>

      <Field label="Skills (type and press Enter)" id="skills" error={errors.skills}>
        <div className="tag-input">
          {profile.skills.map((s) => (
            <span key={s}>{s} <button type="button" onClick={() => removeSkill(s)} aria-label={'Remove ' + s}>×</button></span>
          ))}
          <input id="skills" value={skillText} onChange={(e) => setSkillText(e.target.value)} onKeyDown={skillKey} placeholder="e.g. React" />
        </div>
      </Field>

      <button className="save" type="submit">Save profile</button>
    </form>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ProfileEditor />);
