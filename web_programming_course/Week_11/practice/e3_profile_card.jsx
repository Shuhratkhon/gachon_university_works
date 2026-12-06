// E3 - ProfileCard with a default prop
// avatarUrl is optional. If the parent doesn't pass it, the card shows the first letter
// of the name in a circle (the placeholder site from the study guide is dead now).

function ProfileCard({ name, role, email, avatarUrl = null }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
      {avatarUrl ? (
        <img src={avatarUrl} alt={name} width="56" height="56" style={{ borderRadius: '50%' }} />
      ) : (
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#3158a5', color: '#fff',
                      display: 'grid', placeItems: 'center', fontSize: 22, fontWeight: 700 }}>
          {name[0]}
        </div>
      )}
      <div>
        <b>{name}</b>
        <div>{role}</div>
        <a href={'mailto:' + email}>{email}</a>
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <ProfileCard name="Prof. Toshpulatov" role="Web Programming professor" email="muhiddin@gachon.ac.kr" />
      <ProfileCard
        name="Shuhratkhon"
        role="Gachon University student"
        email="shuhratxonizatullayev@gmail.com"
        avatarUrl="https://github.com/Shuhratkhon.png"
      />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('e3')).render(<App />);
