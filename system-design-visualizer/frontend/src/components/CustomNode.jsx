import React, { memo, useState } from 'react';
import { Handle, Position } from 'reactflow';
import { NODE_TYPES_CONFIG } from '../utils/nodeConfig';

const CustomNode = memo(({ data, selected }) => {
  const config = NODE_TYPES_CONFIG[data.nodeType] || NODE_TYPES_CONFIG.api;

  return (
    <div
      className="system-node"
      style={{
        minWidth: 160,
        maxWidth: 220,
        background: selected
          ? `rgba(0,212,255,0.06)`
          : config.bgColor,
        border: `1.5px solid ${selected ? '#00d4ff' : config.borderColor}`,
        borderRadius: 14,
        padding: '12px 16px',
        boxShadow: selected
          ? `0 0 0 2px rgba(0,212,255,0.3), 0 8px 32px rgba(0,0,0,0.4)`
          : `0 4px 20px rgba(0,0,0,0.3)`,
        backdropFilter: 'blur(10px)',
        transition: 'all 0.2s ease',
        cursor: 'grab',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Gradient accent top bar */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 2,
        background: `linear-gradient(90deg, transparent, ${config.color}, transparent)`,
        opacity: 0.8
      }} />

      {/* Handles */}
      <Handle type="target" position={Position.Top} style={{ top: -6 }} />
      <Handle type="source" position={Position.Bottom} style={{ bottom: -6 }} />
      <Handle type="target" position={Position.Left} style={{ left: -6 }} />
      <Handle type="source" position={Position.Right} style={{ right: -6 }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Icon circle */}
        <div style={{
          width: 36, height: 36,
          borderRadius: 10,
          background: config.gradient,
          border: `1px solid ${config.borderColor}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16,
          flexShrink: 0,
        }}>
          {config.icon}
        </div>

        <div style={{ minWidth: 0 }}>
          <div style={{
            fontSize: 8,
            fontFamily: 'JetBrains Mono, monospace',
            color: config.color,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 2,
            opacity: 0.9,
          }}>
            {data.nodeType}
          </div>
          <div style={{
            fontSize: 13,
            fontWeight: 600,
            color: '#e2e8f0',
            fontFamily: 'DM Sans, sans-serif',
            lineHeight: 1.2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {data.label}
          </div>
        </div>
      </div>

      {data.description && (
        <div style={{
          marginTop: 8,
          paddingTop: 8,
          borderTop: `1px solid ${config.borderColor}`,
          fontSize: 10,
          color: '#64748b',
          fontFamily: 'DM Sans, sans-serif',
          lineHeight: 1.4,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {data.description}
        </div>
      )}
    </div>
  );
});

CustomNode.displayName = 'CustomNode';
export default CustomNode;
