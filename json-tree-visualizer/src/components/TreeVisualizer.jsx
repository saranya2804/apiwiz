// src/components/TreeVisualizer.jsx
import React, { useCallback, useState, useRef, useEffect } from 'react';
import ReactFlow, { Background, Controls, useReactFlow } from 'reactflow';
import 'reactflow/dist/style.css';

export default function TreeVisualizer({ nodes: initNodes, edges: initEdges, searchedNodeId }) {
  const [nodes, setNodes] = useState(initNodes || []);
  const [edges, setEdges] = useState(initEdges || []);
  const reactFlowWrapper = useRef(null);
  const { setCenter, fitView } = useReactFlow?.() || {};

  useEffect(() => {
    setNodes(initNodes || []);
    setEdges(initEdges || []);
  }, [initNodes, initEdges]);

  // handle highlight when searchedNodeId changes
  useEffect(() => {
    if (!searchedNodeId) return;
    setNodes((nds) =>
      nds.map((n) => {
        if (n.id === searchedNodeId) {
          return { ...n, style: { ...n.style, boxShadow: '0 0 0 4px rgba(255,0,100,0.2)' } };
        }
        return { ...n, style: { ...n.style, boxShadow: 'none' } };
      })
    );

    // center / pan to node
    const target = nodes.find((n) => n.id === searchedNodeId);
    if (target && setCenter) {
      // setCenter expects coordinates; center smoothly
      setCenter(target.position.x, target.position.y, { zoom: 1.2, duration: 300 });
    } else if (target && reactFlowWrapper.current) {
      // fallback: fit view
      try { fitView?.(); } catch {}
    }
  }, [searchedNodeId /* nodes deliberately included below by closure */]);

  return (
    <div style={{ height: '70vh',width: '30vw', border: '1px solid #414040ff', backgroundColor:'white' }} ref={reactFlowWrapper}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
