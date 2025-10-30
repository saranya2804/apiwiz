// src/utils/jsonToGraph.js
let nodeIdCounter = 0;
const genId = () => `n${nodeIdCounter++}`;

// Enhanced color palette and UI
function createNode(label, type, path, x = 0, y = 0) {
  const colors = {
    object: {
      bg: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', // blue tint
      border: '#1d4ed8',
      emoji: '🧩'
    },
    array: {
      bg: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)', // green tint
      border: '#15803d',
      emoji: '🗂️'
    },
    primitive: {
      bg: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', // yellow tint
      border: '#b45309',
      emoji: '🔹'
    }
  };

  const style = {
    padding: 10,
    borderRadius: 8,
    border: `1.8px solid ${colors[type].border}`,
    background: colors[type].bg,
    fontFamily: 'Inter, sans-serif',
    fontSize: 13,
    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
    transition: 'all 0.2s ease-in-out',
    cursor: 'pointer',
    minWidth: 100,
    textAlign: 'center'
  };

  return {
    id: genId(),
    data: { 
      label: `${colors[type].emoji} ${label}`, 
      type, 
      path 
    },
    position: { x, y },
    style
  };
}

// Layout logic (same as before, clean and simple)
function jsonToGraph(json) {
  nodeIdCounter = 0;
  const nodes = [];
  const edges = [];

  const levelSpacingY = 150;
  const siblingSpacingX = 200;
  const levelPositions = {}; // track next x per level

  function ensureLevelX(level) {
    if (!(level in levelPositions)) levelPositions[level] = 0;
    const x = levelPositions[level];
    levelPositions[level] += siblingSpacingX;
    return x;
  }

  function walk(value, key, parentNodeId, path, level) {
    const isArray = Array.isArray(value);
    const isObject = !isArray && value !== null && typeof value === 'object';
    const type = isObject ? 'object' : isArray ? 'array' : 'primitive';
    const label = type === 'primitive' 
      ? `${key}: ${String(value)}` 
      : (key ?? (isArray ? '[]' : '{}'));
    
    const x = ensureLevelX(level);
    const y = level * levelSpacingY;

    const node = createNode(label, type, path, x, y);
    nodes.push(node);

    if (parentNodeId) {
      edges.push({
        id: `e${parentNodeId}-${node.id}`,
        source: parentNodeId,
        target: node.id,
        animated: true, // 💫 animated lines
        style: { stroke: '#4b5563', strokeWidth: 1.5 }
      });
    }

    if (isObject) {
      for (const [k, v] of Object.entries(value)) {
        walk(v, k, node.id, path ? `${path}.${k}` : k, level + 1);
      }
    } else if (isArray) {
      for (let i = 0; i < value.length; i++) {
        walk(value[i], `[${i}]`, node.id, path ? `${path}[${i}]` : `[${i}]`, level + 1);
      }
    }
    return node.id;
  }

  walk(json, 'root', null, '', 0);
  return { nodes, edges };
}

export default jsonToGraph;
