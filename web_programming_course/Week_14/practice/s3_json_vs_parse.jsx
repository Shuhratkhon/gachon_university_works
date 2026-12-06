// S3 - study guide: res.json() vs JSON.parse(text)
// res.json() is part of the Fetch API: it reads the body AND parses it, and returns a Promise.
// JSON.parse(text) is synchronous and only parses a string that I already have.
// both buttons get the same user, by the two different routes.

const USER_URL = 'https://jsonplaceholder.typicode.com/users/2';

function App() {
  const [output, setOutput] = React.useState('Press a button');

  async function withJson() {
    const res = await fetch(USER_URL);
    const user = await res.json(); // read + parse, async
    setOutput('res.json() → ' + user.name + ' (' + typeof user + ')');
  }

  async function withParse() {
    const res = await fetch(USER_URL);
    const text = await res.text(); // just the string
    const user = JSON.parse(text); // parse it myself, sync
    setOutput('res.text() is a ' + typeof text + ' of ' + text.length + ' chars → JSON.parse → ' + user.name);
  }

  return (
    <div>
      <button onClick={withJson}>Use res.json()</button>
      <button onClick={withParse}>Use res.text() + JSON.parse</button>
      <p style={{ fontFamily: 'Consolas, monospace', fontSize: 13 }}>{output}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('s3')).render(<App />);
