import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ fontFamily: 'system-ui', padding: 24 }}>
      <h1>React + S3 Demo</h1>
      <p>This is a dummy React app deployed via GitHub Actions to S3.</p>
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
    </div>
  );
}

export default App
