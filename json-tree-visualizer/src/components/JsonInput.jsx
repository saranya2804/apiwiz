// src/components/JsonInput.jsx
import React, { useState } from 'react';

export default function JsonInput({ onVisualize }) {
  const [text, setText] = useState(`{
  "user": { "name": "Alice", "address": { "city": "NY" } },
  "items": [ { "name": "item1" }, { "name": "item2" } ]
}`);
  const [error, setError] = useState('');

  function handleVisualize() {
    try {
      const parsed = JSON.parse(text);
      setError('');
      onVisualize(parsed);
    } catch (e) {
      setError('Invalid JSON: ' + e.message);
    }
  }

  return (
    <div>
      <textarea value={text} onChange={(e) => setText(e.target.value)}
        rows={12} style={{ width: '100%', fontFamily: 'monospace' }} />
      <div style={{ marginTop: 8 }}>
        <button
    onClick={handleVisualize}
    style={{
      padding: "10px 20px",
      borderRadius: "12px",
      background: "linear-gradient(90deg, #2563eb, #4f46e5)", // blue gradient
      color: "#fff",
      fontWeight: 600,
      border: "none",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      cursor: "pointer",
      transition: "all 0.2s ease-in-out",
    }}
    onMouseOver={(e) => (e.currentTarget.style.background = "linear-gradient(90deg, #1d4ed8, #4338ca)")}
    onMouseOut={(e) => (e.currentTarget.style.background = "linear-gradient(90deg, #2563eb, #4f46e5)")}
  >
    Generate Tree
  </button>

  <button
    onClick={() => {
      setText("");
      setError("");
    }}
    style={{
      padding: "10px 20px",
      borderRadius: "12px",
      backgroundColor: "#e5e7eb", // light gray
      color: "#111827",
      fontWeight: 600,
      border: "none",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      cursor: "pointer",
      transition: "all 0.2s ease-in-out",
      marginLeft:20
    }}
    onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#d1d5db")}
    onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e5e7eb")}
  >
    Clear
  </button>
      </div>
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
}
