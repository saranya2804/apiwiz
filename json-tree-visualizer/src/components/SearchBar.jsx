// src/components/SearchBar.jsx
import React, { useState } from 'react';
import { parsePath } from '../utils/pathParser';

export default function SearchBar({ nodes, onMatch }) {
  const [q, setQ] = useState('');
  const [message, setMessage] = useState('');

  function handleSearch() {
    const tokens = parsePath(q);
    if (tokens.length === 0) {
      setMessage('Enter a path like $.user.address.city or items[0].name');
      onMatch(null);
      return;
    }
    // find node whose path endsWith tokens joined (we stored path as dot/ bracket notation)
    const targetStr = tokens.reduce((acc, t, i) => {
      if (i === 0) return t;
      // if numeric index token, add [i] style
      if (/^\d+$/.test(t)) return `${acc}[${t}]`;
      return `${acc}.${t}`;
    }, '');

    // first try exact match of node.data.path, otherwise search by ending match
    let found = nodes.find(n => n.data?.path === targetStr);
    if (!found) {
      found = nodes.find(n => (n.data?.path || '').endsWith(targetStr));
    }
    if (found) {
      setMessage('Match found');
      onMatch(found.id);
    } else {
      setMessage('No match found');
      onMatch(null);
    }
  }

  return (
    <div
  style={{
    marginTop: 12,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#f8f9fa',
    padding: '10px 14px',
    borderRadius: 8,
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  }}
>
  <input
    value={q}
    onChange={(e) => setQ(e.target.value)}
    placeholder="$.user.address.city or items[0].name"
    style={{
      flex: 1,
      padding: '8px 12px',
      border: '1px solid #ccc',
      borderRadius: 6,
      outline: 'none',
      fontSize: 14,
      transition: 'border-color 0.2s ease',
    }}
    onFocus={(e) => (e.target.style.borderColor = '#007bff')}
    onBlur={(e) => (e.target.style.borderColor = '#ccc')}
  />

  <button
    onClick={handleSearch}
    style={{
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: 6,
      cursor: 'pointer',
      fontWeight: 'bold',
      fontSize: 14,
      transition: 'background-color 0.2s ease, transform 0.1s ease',
    }}
    onMouseEnter={(e) => (e.target.style.backgroundColor = '#0056b3')}
    onMouseLeave={(e) => (e.target.style.backgroundColor = '#007bff')}
    onMouseDown={(e) => (e.target.style.transform = 'scale(0.95)')}
    onMouseUp={(e) => (e.target.style.transform = 'scale(1)')}
  >
    Search
  </button>

  <span style={{ marginLeft: 10, fontSize: 14, color: '#555' }}>{message}</span>
</div>

  );
}
