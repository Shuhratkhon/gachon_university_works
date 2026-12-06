// M5 - lifting state up
// the scores live in the parent (ScoreBoard), so it can show the total.
// the children only get a value and functions through props:
// data goes down, events go up.

function PlayerScore({ name, score, onAdd, onReset }) {
  return (
    <div style={{ border: '1px solid #c9d1e6', borderRadius: 10, padding: 10, textAlign: 'center' }}>
      <b>{name}</b>
      <p style={{ fontSize: 28, margin: '4px 0' }}>{score}</p>
      <button onClick={onAdd}>+1 point</button>
      <button onClick={onReset}>Reset</button>
    </div>
  );
}

function ScoreBoard() {
  const [team, setTeam] = React.useState({ red: 0, blue: 0 });

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <PlayerScore
          name="Red team"
          score={team.red}
          onAdd={() => setTeam({ ...team, red: team.red + 1 })}
          onReset={() => setTeam({ ...team, red: 0 })}
        />
        <PlayerScore
          name="Blue team"
          score={team.blue}
          onAdd={() => setTeam({ ...team, blue: team.blue + 1 })}
          onReset={() => setTeam({ ...team, blue: 0 })}
        />
      </div>
      <p><b>Total points: {team.red + team.blue}</b></p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('m5')).render(<ScoreBoard />);
