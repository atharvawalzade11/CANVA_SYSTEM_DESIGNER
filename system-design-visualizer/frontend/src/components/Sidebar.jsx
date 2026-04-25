import React from 'react';
import { SIDEBAR_ITEMS } from '../utils/nodeConfig';

const Sidebar = () => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside style={{
      width: 220,
      background: 'var(--bg-panel)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 16px 14px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{
          fontSize: 10,
          fontFamily: 'JetBrains Mono, monospace',
          color: 'var(--accent)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: 4,
        }}>Components</div>
        <div style={{
          fontSize: 11,
          color: 'var(--text-secondary)',
          fontFamily: 'DM Sans, sans-serif',
        }}>Drag onto canvas</div>
      </div>

      {/* Component list */}
      <div style={{
        padding: '12px 10px',
        overflowY: 'auto',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}>
        {SIDEBAR_ITEMS.map((item) => (
          <div
            key={item.type}
            draggable
            onDragStart={(e) => onDragStart(e, item.type)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              background: item.bgColor,
              border: `1px solid ${item.borderColor}`,
              borderRadius: 10,
              cursor: 'grab',
              transition: 'all 0.2s ease',
              userSelect: 'none',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateX(4px)';
              e.currentTarget.style.borderColor = item.color;
              e.currentTarget.style.boxShadow = `0 4px 16px rgba(0,0,0,0.3), 0 0 0 1px ${item.color}33`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateX(0)';
              e.currentTarget.style.borderColor = item.borderColor;
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{
              width: 30, height: 30,
              borderRadius: 8,
              background: `linear-gradient(135deg, ${item.color}22, ${item.color}08)`,
              border: `1px solid ${item.color}44`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14,
              flexShrink: 0,
            }}>
              {item.icon}
            </div>
            <div>
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                color: '#e2e8f0',
                fontFamily: 'DM Sans, sans-serif',
                lineHeight: 1.2,
              }}>{item.label}</div>
              <div style={{
                fontSize: 9,
                color: item.color,
                fontFamily: 'JetBrains Mono, monospace',
                opacity: 0.8,
                marginTop: 1,
              }}>{item.type}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer hint */}
      <div style={{
        padding: '12px 14px',
        borderTop: '1px solid var(--border)',
        fontSize: 10,
        color: 'var(--text-muted)',
        fontFamily: 'JetBrains Mono, monospace',
        lineHeight: 1.5,
      }}>
        <div>↖ drag to canvas</div>
        <div>double-click to edit</div>
        <div>del / backspace to remove</div>
      </div>
    </aside>
  );
};

export default Sidebar;
