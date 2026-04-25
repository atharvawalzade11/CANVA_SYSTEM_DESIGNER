import React, { useState, useEffect } from 'react';
import { X, Save, FolderOpen, Trash2, Clock, Layers } from 'lucide-react';
import { diagramAPI } from '../utils/api';
import toast from 'react-hot-toast';

const SaveLoadModal = ({ onClose, onLoad, currentNodes, currentEdges }) => {
  const [tab, setTab] = useState('save');
  const [diagramName, setDiagramName] = useState('');
  const [diagrams, setDiagrams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (tab === 'load') fetchDiagrams();
  }, [tab]);

  const fetchDiagrams = async () => {
    setLoading(true);
    try {
      const res = await diagramAPI.getAll();
      setDiagrams(res.data.data || []);
    } catch {
      toast.error('Failed to load diagrams');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!diagramName.trim()) return;
    setSaving(true);
    try {
      await diagramAPI.create({
        name: diagramName.trim(),
        nodes: currentNodes,
        edges: currentEdges,
      });
      toast.success('Diagram saved!');
      onClose();
    } catch {
      toast.error('Failed to save diagram');
    } finally {
      setSaving(false);
    }
  };

  const handleLoad = async (diagram) => {
    try {
      const res = await diagramAPI.getById(diagram._id);
      onLoad(res.data.data);
      toast.success(`Loaded "${diagram.name}"`);
      onClose();
    } catch {
      toast.error('Failed to load diagram');
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    try {
      await diagramAPI.delete(id);
      setDiagrams(prev => prev.filter(d => d._id !== id));
      toast.success('Deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div
      className="modal-backdrop"
      style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div
        className="animate-fade-up"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 18, padding: 28, width: 480, maxWidth: '92vw', maxHeight: '80vh',
          display: 'flex', flexDirection: 'column',
          boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#e2e8f0', fontFamily: 'Syne, sans-serif' }}>
            Diagrams
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
            color: 'var(--text-secondary)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.15)'; e.currentTarget.style.color = '#ef4444'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
          ><X size={14} /></button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: 4 }}>
          {[{ id: 'save', icon: <Save size={13} />, label: 'Save Current' }, { id: 'load', icon: <FolderOpen size={13} />, label: 'Load Saved' }].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1, padding: '8px 12px',
                borderRadius: 8, border: 'none',
                background: tab === t.id ? 'var(--accent)' : 'transparent',
                color: tab === t.id ? '#000' : 'var(--text-secondary)',
                fontWeight: tab === t.id ? 700 : 500,
                fontSize: 12, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                transition: 'all 0.2s',
              }}
            >
              {t.icon}{t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {tab === 'save' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{
              padding: 14, borderRadius: 12,
              background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)',
              display: 'flex', gap: 10, alignItems: 'center',
            }}>
              <Layers size={16} color='var(--accent)' />
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif' }}>
                <strong style={{ color: 'var(--accent)' }}>{currentNodes.length}</strong> nodes &nbsp;·&nbsp;
                <strong style={{ color: 'var(--accent)' }}>{currentEdges.length}</strong> connections will be saved
              </div>
            </div>
            <input
              autoFocus
              value={diagramName}
              onChange={e => setDiagramName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              placeholder="Diagram name (e.g. Auth Microservices)"
              style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
                borderRadius: 10, padding: '11px 14px',
                color: '#e2e8f0', fontSize: 14, fontFamily: 'DM Sans, sans-serif',
                outline: 'none', width: '100%',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
            <button
              onClick={handleSave}
              disabled={!diagramName.trim() || saving}
              style={{
                padding: '12px 0', borderRadius: 10,
                background: diagramName.trim() ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
                border: 'none', color: diagramName.trim() ? '#000' : 'var(--text-muted)',
                fontWeight: 700, fontSize: 14, cursor: diagramName.trim() ? 'pointer' : 'not-allowed',
                fontFamily: 'DM Sans, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}
            >
              <Save size={15} />
              {saving ? 'Saving...' : 'Save Diagram'}
            </button>
          </div>
        )}

        {tab === 'load' && (
          <div style={{ overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>
                Loading...
              </div>
            ) : diagrams.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40 }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>📭</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 13, fontFamily: 'DM Sans, sans-serif' }}>No saved diagrams yet</div>
              </div>
            ) : (
              diagrams.map(d => (
                <div
                  key={d._id}
                  onClick={() => handleLoad(d)}
                  style={{
                    padding: '14px 16px', borderRadius: 12,
                    background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
                    cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,212,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0', fontFamily: 'DM Sans, sans-serif' }}>{d.name}</div>
                    <div style={{ display: 'flex', gap: 12, marginTop: 4, fontSize: 11, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                      <span style={{ color: 'var(--accent)' }}>{d.nodes?.length || 0} nodes</span>
                      <span>·</span>
                      <span>{d.edges?.length || 0} edges</span>
                      <span>·</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Clock size={9} />{formatDate(d.createdAt)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={e => handleDelete(e, d._id)}
                    style={{
                      width: 28, height: 28, borderRadius: 7,
                      background: 'transparent', border: '1px solid transparent',
                      color: 'var(--text-muted)', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.2s', flexShrink: 0,
                    }}
                    onMouseEnter={e => { e.stopPropagation(); e.currentTarget.style.background = 'rgba(239,68,68,0.15)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'; e.currentTarget.style.color = '#ef4444'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SaveLoadModal;
