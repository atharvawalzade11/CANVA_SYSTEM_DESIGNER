import React, { useCallback, useRef, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
  BackgroundVariant,
} from 'reactflow';
import CustomNode from './CustomNode';
import NodeEditModal from './NodeEditModal';
import { NODE_TYPES_CONFIG } from '../utils/nodeConfig';
import toast from 'react-hot-toast';

const nodeTypes = { customNode: CustomNode };

let nodeIdCounter = 1;

const DEFAULT_EDGE = {
  type: 'smoothstep',
  markerEnd: { type: MarkerType.ArrowClosed, width: 18, height: 18, color: '#00d4ff' },
  style: { stroke: '#00d4ff', strokeWidth: 2 },
  animated: false,
};

const DiagramCanvas = ({ nodes, edges, setNodes, setEdges, onNodeCountChange, onEdgeCountChange }) => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [editingNode, setEditingNode] = useState(null);

  const onNodesChange = useCallback((changes) => {
    setNodes(nds => {
      const updated = applyNodeChanges(changes, nds);
      onNodeCountChange(updated.length);
      return updated;
    });
  }, [setNodes, onNodeCountChange]);

  const onEdgesChange = useCallback((changes) => {
    setEdges(eds => {
      const updated = applyEdgeChanges(changes, eds);
      onEdgeCountChange(updated.length);
      return updated;
    });
  }, [setEdges, onEdgeCountChange]);

  const onConnect = useCallback((params) => {
    setEdges(eds => {
      const updated = addEdge({ ...params, ...DEFAULT_EDGE }, eds);
      onEdgeCountChange(updated.length);
      return updated;
    });
  }, [setEdges, onEdgeCountChange]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback((event) => {
    event.preventDefault();
    const nodeType = event.dataTransfer.getData('application/reactflow');
    if (!nodeType || !reactFlowInstance) return;

    const config = NODE_TYPES_CONFIG[nodeType];
    if (!config) return;

    const position = reactFlowInstance.screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });

    const newNode = {
      id: `node-${Date.now()}-${nodeIdCounter++}`,
      type: 'customNode',
      position,
      data: {
        label: config.label,
        description: config.description,
        nodeType,
      },
    };

    setNodes(nds => {
      const updated = [...nds, newNode];
      onNodeCountChange(updated.length);
      return updated;
    });
    toast.success(`${config.label} added`, { duration: 1500 });
  }, [reactFlowInstance, setNodes, onNodeCountChange]);

  const onNodeDoubleClick = useCallback((_event, node) => {
    setEditingNode(node);
  }, []);

  const handleSaveNodeEdit = useCallback((nodeId, newData) => {
    setNodes(nds => nds.map(n =>
      n.id === nodeId ? { ...n, data: { ...n.data, ...newData } } : n
    ));
  }, [setNodes]);

  const minimapNodeColor = (node) => {
    const config = NODE_TYPES_CONFIG[node.data?.nodeType];
    return config ? config.color : '#00d4ff';
  };

  return (
    <div
      ref={reactFlowWrapper}
      style={{ flex: 1, height: '100%', position: 'relative' }}
      id="diagram-canvas"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeDoubleClick={onNodeDoubleClick}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={DEFAULT_EDGE}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
        multiSelectionKeyCode="Shift"
        style={{ background: 'var(--bg-canvas)' }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.2}
          color="#1e2d4a"
        />
        <Controls style={{ bottom: 24, left: 24 }} />
        <MiniMap
          nodeColor={minimapNodeColor}
          maskColor="rgba(10,14,26,0.85)"
          style={{ bottom: 24, right: 24 }}
          nodeStrokeWidth={2}
        />
      </ReactFlow>

      {nodes.length === 0 && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center', pointerEvents: 'none',
        }}>
          <div style={{ fontSize: 56, marginBottom: 16, opacity: 0.15 }}>⬡</div>
          <div style={{
            fontSize: 20, fontWeight: 700,
            color: '#2a3a55',
            fontFamily: 'Syne, sans-serif',
            marginBottom: 8,
          }}>
            Canvas is empty
          </div>
          <div style={{
            fontSize: 12, color: '#1e2d4a',
            fontFamily: 'JetBrains Mono, monospace',
          }}>
            Drag components from the sidebar to get started
          </div>
        </div>
      )}

      {editingNode && (
        <NodeEditModal
          node={editingNode}
          onClose={() => setEditingNode(null)}
          onSave={handleSaveNodeEdit}
        />
      )}
    </div>
  );
};

export default DiagramCanvas;
