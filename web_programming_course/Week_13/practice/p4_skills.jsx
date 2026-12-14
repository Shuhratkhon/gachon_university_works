// P4 - skills checklist with a counter
// the selected skills are an array in state (add with spread, remove with filter).
// a warning shows up when more than 3 are picked.

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'SQL'];

function SkillsChecklist() {
  const [picked, setPicked] = React.useState(['HTML', 'Python']);

  function toggle(skill) {
    if (picked.includes(skill)) setPicked(picked.filter((s) => s !== skill));
    else setPicked([...picked, skill]);
  }

  return (
    <fieldset style={{ border: '1px solid #334155', borderRadius: 8 }}>
      <legend>Your strongest skills</legend>
      {SKILLS.map((skill) => (
        <label key={skill} style={{ display: 'block' }}>
          <input type="checkbox" checked={picked.includes(skill)} onChange={() => toggle(skill)} /> {skill}
        </label>
      ))}
      <p style={{ marginBottom: 0 }}>Selected: <b>{picked.length}</b> {picked.length > 0 && '(' + picked.join(', ') + ')'}</p>
      {picked.length > 3 && <p className="err" style={{ margin: 0 }}>Pick 3 at most, the ones you are really good at.</p>}
    </fieldset>
  );
}

ReactDOM.createRoot(document.getElementById('p4')).render(<SkillsChecklist />);
