import React from 'react';
import { Save, FolderOpen, Download, Trash2, Plus, GitBranch } from 'lucide-react';

const Toolbar = ({ onSaveLoad, onExport, onClear, nodeCount, edgeCount }) => {
  return (
    <header style={{
      height: 56,
      background: 'var(--bg-panel)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px',
      zIndex: 10,
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 32, height: 32,
          borderRadius: 9,
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 16px rgba(0,212,255,0.3)',
        }}>
          <GitBranch size={16} color="#000" strokeWidth={2.5} />
        </div>
        <div>
          <div style={{
            fontSize: 14, fontWeight: 800,
            fontFamily: 'Syne, sans-serif',
            background: 'linear-gradient(90deg, var(--accent), #a78bfa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1,
          }}>
            SysDesign
          </div>
          <div style={{
            fontSize: 9, color: 'var(--text-muted)',
            fontFamily: 'JetBrains Mono, monospace',
            letterSpacing: '0.1em', marginTop: 1,
          }}>
            VISUALIZER
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'flex', gap: 16, alignItems: 'center',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid var(--border)',
        borderRadius: 10, padding: '6px 14px',
      }}>
        <Stat label="Nodes" value={nodeCount} color="var(--accent)" />
        <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
        <Stat label="Edges" value={edgeCount} color="#a78bfa" />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8 }}>
        <ToolbarBtn icon={<Save size={14} />} label="Save / Load" onClick={() => onSaveLoad('save')} color="var(--accent)" />
        <ToolbarBtn icon={<FolderOpen size={14} />} label="Load" onClick={() => onSaveLoad('load')} color="#a78bfa" />
        <ToolbarBtn icon={<Download size={14} />} label="Export PNG" onClick={onExport} color="var(--success)" />
        <ToolbarBtn icon={<Trash2 size={14} />} label="Clear" onClick={onClear} color="var(--danger)" danger />
      </div>
    </header>
  );
};

const Stat = ({ label, value, color }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontSize: 16, fontWeight: 700, color, fontFamily: 'Syne, sans-serif', lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', marginTop: 1 }}>{label}</div>
  </div>
);

const ToolbarBtn = ({ icon, label, onClick, color, danger }) => (
  <button
    onClick={onClick}
    title={label}
    style={{
      height: 34, padding: '0 14px',
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid var(--border)',
      borderRadius: 9,
      color: 'var(--text-secondary)',
      fontSize: 12, fontWeight: 500,
      cursor: 'pointer',
      display: 'flex', alignItems: 'center', gap: 6,
      fontFamily: 'DM Sans, sans-serif',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.background = danger ? 'rgba(239,68,68,0.12)' : `${color}18`;
      e.currentTarget.style.borderColor = danger ? 'rgba(239,68,68,0.4)' : `${color}66`;
      e.currentTarget.style.color = danger ? '#ef4444' : color;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
      e.currentTarget.style.borderColor = 'var(--border)';
      e.currentTarget.style.color = 'var(--text-secondary)';
    }}
  >
    {icon}
    <span style={{ display: 'none', '@media(minWidth:768px)': { display: 'inline' } }}>{label}</span>
  </button>
);

export default Toolbar;
