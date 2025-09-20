"use client";

import React, { memo } from 'react';
import { Handle, Position, NodeProps, useStore } from 'reactflow';

// Tipe untuk style kita
type HandleStyle = React.CSSProperties;

const CustomNode = ({ id, data }: NodeProps) => {
  // `useStore` adalah hook dari React Flow untuk mengakses data internal,
  // dalam kasus ini, kita mengambil semua 'edges' (garis).
  const edges = useStore((s) => s.edges);

  // Mendefinisikan style untuk titik yang terlihat dan yang tersembunyi
  const baseStyle: HandleStyle = { width: '8px', height: '8px', borderRadius: '50%', border: 'none' };
  const visibleStyle: HandleStyle = { ...baseStyle, background: 'white' };
  const hiddenStyle: HandleStyle = { ...baseStyle, background: 'transparent' };

  // Logika untuk memeriksa koneksi pada setiap handle
  // `some` akan berhenti dan mengembalikan `true` jika menemukan satu saja edge yang cocok
  const isTargetConnected = edges.some((edge) => edge.target === id);
  const isSourceRightConnected = edges.some((edge) => edge.source === id && edge.sourceHandle === 'right');
  const isSourceBottomConnected = edges.some((edge) => edge.source === id && edge.sourceHandle === 'bottom');
  const isSourceTopConnected = edges.some((edge) => edge.source === id && edge.sourceHandle === 'top');

  return (
    <div className="bg-slate-800 text-white border-2 border-cyan-400 rounded-lg p-4 shadow-lg min-w-[200px] text-center">
      
      {/* Gunakan ternary operator untuk memilih style berdasarkan status koneksi */}
      <Handle 
        type="target" 
        position={Position.Left} 
        style={isTargetConnected ? visibleStyle : hiddenStyle} 
      />
      
      <div>{data.label}</div>
      
      <Handle 
        type="source" 
        position={Position.Right} 
        id="right" 
        style={isSourceRightConnected ? visibleStyle : hiddenStyle} 
      />
      
      <Handle 
        type="source" 
        position={Position.Bottom} 
        id="bottom" 
        style={isSourceBottomConnected ? visibleStyle : hiddenStyle} 
      />
      
      <Handle 
        type="source" 
        position={Position.Top} 
        id="top" 
        style={isSourceTopConnected ? visibleStyle : hiddenStyle} 
      />
      
    </div>
  );
};

CustomNode.displayName = 'CustomNode';

export default memo(CustomNode);