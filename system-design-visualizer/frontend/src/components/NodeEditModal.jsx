import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { NODE_TYPES_CONFIG } from '../utils/nodeConfig';

const NodeEditModal = ({ node, onClose, onSave }) => {
  const [label, setLabel] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (node) {
      setLabel(node.data.label || '');
      setDescription(node.data.description || '');
    }
  }, [node]);

  if (!node) return null;

  const config = NODE_TYPES_CONFIG[node.data.nodeType] || NODE_TYPES_CONFIG.api;

  const handleSave = () => {
    if (!label.trim()) return;
    onSave(node.id, { label: label.trim(), description: description.trim() });
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) handleSave();
    if (e.key === 'Escape') onClose();
  };

  return (
    <div
      className="modal-backdrop"
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="animate-fade-up"
        style={{
          background: 'var(--bg-card)',
          border: `1px solid ${config.borderColor}`,
          borderRadius: 18,
          padding: 28,
          width: 420,
          maxWidth: '90vw',
          boxShadow: `0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px ${config.color}22`,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40,
              borderRadius: 12,
              background: config.gradient,
              border: `1px solid ${config.borderColor}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
            }}>
              {config.icon}
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0', fontFamily: 'Syne, sans-serif' }}>
                Edit Node
              </div>
              <div style={{ fontSize: 11, color: config.color, fontFamily: 'JetBrains Mono, monospace', marginTop: 1 }}>
                {node.data.nodeType}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32, height: 32,
              borderRadius: 8,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.15)'; e.currentTarget.style.color = '#ef4444'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
          >
            <X size={14} />
          </button>
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{
              display: 'block', marginBottom: 6,
              fontSize: 11, fontWeight: 600,
              color: 'var(--text-secondary)',
              fontFamily: 'JetBrains Mono, monospace',
              textTransform: 'uppercase', letterSpacing: '0.08em',
            }}>
              Node Name
            </label>
            <input
              autoFocus
              value={label}
              onChange={e => setLabel(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. Auth Service"
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${config.borderColor}`,
                borderRadius: 10,
                padding: '10px 14px',
                color: '#e2e8f0',
                fontSize: 14,
                fontFamily: 'DM Sans, sans-serif',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = config.color}
              onBlur={e => e.target.style.borderColor = config.borderColor}
            />
          </div>

          <div>
            <label style={{
              display: 'block', marginBottom: 6,
              fontSize: 11, fontWeight: 600,
              color: 'var(--text-secondary)',
              fontFamily: 'JetBrains Mono, monospace',
              textTransform: 'uppercase', letterSpacing: '0.08em',
            }}>
              Description <span style={{ opacity: 0.5 }}>(optional)</span>
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              onKeyDown={e => e.key === 'Escape' && onClose()}
              placeholder="Describe this component's role..."
              rows={3}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${config.borderColor}`,
                borderRadius: 10,
                padding: '10px 14px',
                color: '#e2e8f0',
                fontSize: 13,
                fontFamily: 'DM Sans, sans-serif',
                outline: 'none',
                resize: 'vertical',
                minHeight: 80,
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = config.color}
              onBlur={e => e.target.style.borderColor = config.borderColor}
            />
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1, padding: '10px 0',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border)',
              borderRadius: 10, color: 'var(--text-secondary)',
              fontSize: 13, fontWeight: 500, cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!label.trim()}
            style={{
              flex: 2, padding: '10px 0',
              background: label.trim() ? `linear-gradient(135deg, ${config.color}cc, ${config.color}88)` : 'rgba(255,255,255,0.05)',
              border: `1px solid ${label.trim() ? config.color : 'var(--border)'}`,
              borderRadius: 10,
              color: label.trim() ? '#000' : 'var(--text-muted)',
              fontSize: 13, fontWeight: 600, cursor: label.trim() ? 'pointer' : 'not-allowed',
              fontFamily: 'DM Sans, sans-serif',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              transition: 'all 0.2s',
            }}
          >
            <Save size={14} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default NodeEditModal;
