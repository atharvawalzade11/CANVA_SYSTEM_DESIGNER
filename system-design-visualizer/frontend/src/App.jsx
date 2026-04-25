import React, { useState, useCallback, useRef } from 'react';
import { useNodesState, useEdgesState } from 'reactflow';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import html2canvas from 'html2canvas';

import Toolbar from './components/Toolbar';
import Sidebar from './components/Sidebar';
import DiagramCanvas from './components/DiagramCanvas';
import SaveLoadModal from './components/SaveLoadModal';
import { MarkerType } from 'reactflow';

const defaultEdgeOptions = {
  type: 'smoothstep',
  markerEnd: { type: MarkerType.ArrowClosed, width: 18, height: 18, color: '#00d4ff' },
  style: { stroke: '#00d4ff', strokeWidth: 2 },
};

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [showSaveLoad, setShowSaveLoad] = useState(false);
  const [saveLoadTab, setSaveLoadTab] = useState('save');
  const [nodeCount, setNodeCount] = useState(0);
  const [edgeCount, setEdgeCount] = useState(0);

  const handleSaveLoad = (tab) => {
    setSaveLoadTab(tab);
    setShowSaveLoad(true);
  };

  const handleLoad = useCallback((diagram) => {
    const loadedNodes = (diagram.nodes || []).map(n => ({
      ...n,
      type: 'customNode',
    }));
    const loadedEdges = (diagram.edges || []).map(e => ({
      ...e,
      ...defaultEdgeOptions,
    }));
    setNodes(loadedNodes);
    setEdges(loadedEdges);
    setNodeCount(loadedNodes.length);
    setEdgeCount(loadedEdges.length);
  }, [setNodes, setEdges]);

  const handleClear = useCallback(() => {
    if (nodes.length === 0 && edges.length === 0) {
      toast('Canvas is already empty', { icon: '🤷' });
      return;
    }
    if (window.confirm('Clear the entire canvas? This cannot be undone.')) {
      setNodes([]);
      setEdges([]);
      setNodeCount(0);
      setEdgeCount(0);
      toast.success('Canvas cleared');
    }
  }, [nodes.length, edges.length, setNodes, setEdges]);

  const handleExport = useCallback(async () => {
    const el = document.getElementById('diagram-canvas');
    if (!el) return;
    toast.loading('Generating PNG...', { id: 'export' });
    try {
      const canvas = await html2canvas(el, {
        backgroundColor: '#0a0e1a',
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const link = document.createElement('a');
      link.download = `system-design-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast.success('Exported as PNG!', { id: 'export' });
    } catch (err) {
      toast.error('Export failed', { id: 'export' });
    }
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#131d35',
            color: '#e2e8f0',
            border: '1px solid #1e2d4a',
            borderRadius: 10,
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 13,
          },
          success: { iconTheme: { primary: '#00c896', secondary: '#000' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#000' } },
        }}
      />

      <Toolbar
        onSaveLoad={handleSaveLoad}
        onExport={handleExport}
        onClear={handleClear}
        nodeCount={nodeCount}
        edgeCount={edgeCount}
      />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <DiagramCanvas
          nodes={nodes}
          edges={edges}
          setNodes={setNodes}
          setEdges={setEdges}
          onNodeCountChange={setNodeCount}
          onEdgeCountChange={setEdgeCount}
        />
      </div>

      {showSaveLoad && (
        <SaveLoadModal
          initialTab={saveLoadTab}
          onClose={() => setShowSaveLoad(false)}
          onLoad={handleLoad}
          currentNodes={nodes}
          currentEdges={edges}
        />
      )}
    </div>
  );
}
