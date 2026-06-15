import { useState, useEffect } from 'react';

function App() {
  const [status, setStatus] = useState('Checking environment...');

  useEffect(() => {
    fetch('http://localhost:5001/api/ping')
      .then((res) => res.json())
      .then((data) => setStatus(data.message))
      .catch((err) => setStatus('Error: Make sure the backend is running.'));
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>MacBook Dev Environment Test</h1>
      <p><strong>System Status:</strong> {status}</p>
    </div>
  );
}

export default App;