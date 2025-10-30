import React, { useState } from 'react';
import { ReactFlowProvider } from 'reactflow';
import JsonInput from './components/JsonInput';
import TreeVisualizer from './components/TreeVisualizer';
import SearchBar from './components/SearchBar';
import jsonToGraph from './utils/jsonToGraph';

function App() {
  const [graph, setGraph] = useState({ nodes: [], edges: [] });
  const [highlightNodeId, setHighlightNodeId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  function handleVisualize(parsedJson) {
    const { nodes, edges } = jsonToGraph(parsedJson);
    setGraph({ nodes, edges });
    setHighlightNodeId(null);
  }

  const toggleMode = () => setDarkMode(!darkMode);

  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: '360px 1fr',
    gap: 12,
    padding: 12,
    alignContent: 'center',
    alignSelf: 'center',
    borderRadius: 10,
    backgroundColor: darkMode ? '#1e1e1e' : 'white',
    color: darkMode ? '#f5f5f5' : 'black',
    minHeight: '70vh',
    transition: 'background-color 0.3s ease, color 0.3s ease',
  };

  const toggleContainer = {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
    marginLeft:225,
  };

  const switchStyle = {
    position: 'relative',
    width: 50,
    height: 26,
    backgroundColor: darkMode ? '#4b5563' : '#ccc',
    borderRadius: 20,
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  };

  const circleStyle = {
    position: 'absolute',
    top: 3,
    left: darkMode ? 26 : 3,
    width: 20,
    height: 20,
    backgroundColor: 'white',
    borderRadius: '50%',
    transition: 'left 0.3s ease',
  };

  const labelStyle = {
    fontSize: 14,
    fontWeight: 'bold',
  };

  return (
    <div style={containerStyle}>
      <div>
        <h2>JSON Tree Visualizer</h2>
        <JsonInput onVisualize={handleVisualize} />
        <SearchBar
          nodes={graph.nodes}
          onMatch={(id) => setHighlightNodeId(id)}
        />
      </div>

      <div>
        <div style={toggleContainer}>
          <div style={switchStyle} onClick={toggleMode}>
            <div style={circleStyle}></div>
          </div>
          <span style={labelStyle}>
            {darkMode ? 'Dark Mode 🌙' : 'Light Mode ☀️'}
          </span>
        </div>
        <ReactFlowProvider>
          <TreeVisualizer
            nodes={graph.nodes}
            edges={graph.edges}
            searchedNodeId={highlightNodeId}
          />
        </ReactFlowProvider>
      </div>
    </div>
  );
}

export default App;
