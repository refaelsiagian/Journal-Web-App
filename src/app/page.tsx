"use client";

import React from 'react';
import ReactFlow, { 
  useNodesState, 
  useEdgesState,
  Background,
  Controls,
  PanOnScrollMode
} from 'reactflow';
import 'reactflow/dist/style.css';

import CustomNode from './CustomNode';
// 1. Import komponen Edge kustom yang baru kita buat
import CustomEdge from './CustomEdge';

const nodeTypes = {
  journalNode: CustomNode,
};

// 2. Definisikan tipe edge kustom kita
const edgeTypes = {
  journalEdge: CustomEdge,
};

// Menggunakan node yang sudah diperbesar jaraknya
const initialNodes = [
  { id: 'parent', type: 'journalNode', position: { x: 0, y: 300 }, data: { label: 'Node Induk' }},
  { id: 'child-right', type: 'journalNode', position: { x: 600, y: 300 }, data: { label: 'Cabang Utama' }},
  { id: 'child-right-2', type: 'journalNode', position: { x: 1200, y: 300 }, data: { label: 'Cabang Utama' }},
  { id: 'child-bottom', type: 'journalNode', position: { x: 600, y: 600 }, data: { label: 'Cabang Kedua' }},
  { id: 'child-top', type: 'journalNode', position: { x: 1200, y: 0 }, data: { label: 'Cabang Ketiga' }},
  { id: 'child-top-2', type: 'journalNode', position: { x: 1800, y: 0 }, data: { label: 'Cabang Ketiga' }},
];

// ===== BAGIAN YANG DIUBAH ADA DI SINI =====
const initialEdges = [
  { 
    id: 'e-right', 
    source: 'parent', 
    target: 'child-right', 
    sourceHandle: 'right', 
    type: 'straight',
    // Atur style menjadi putih solid dengan ketebalan 2px
    style: { stroke: '#FFFFFF', strokeWidth: 2 } 
  },
  { 
    id: 'e-right-2', 
    source: 'child-right', 
    target: 'child-right-2', 
    sourceHandle: 'right', 
    type: 'straight',
    // Atur style menjadi putih solid dengan ketebalan 2px
    style: { stroke: '#FFFFFF', strokeWidth: 2 } 
  },
  { 
    id: 'e-top-2', 
    source: 'child-top', 
    target: 'child-top-2', 
    sourceHandle: 'right', 
    type: 'straight',
    // Atur style menjadi putih solid dengan ketebalan 2px
    style: { stroke: '#FFFFFF', strokeWidth: 2 } 
  },
  { 
    id: 'e-bottom', 
    source: 'parent', 
    target: 'child-bottom', 
    sourceHandle: 'bottom', 
    type: 'journalEdge', 
    style: { stroke: '#FFFFFF', strokeWidth: 2 }
  },
  { 
    id: 'e-top', 
    source: 'child-right', 
    target: 'child-top', 
    sourceHandle: 'top', 
    type: 'journalEdge', 
    style: { stroke: '#FFFFFF', strokeWidth: 2 }
  },
];


export default function JournalPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Definisikan viewport awal yang Anda inginkan
  const defaultViewport = { x: 150, y: 55, zoom: 0.7 };

  return (
    <div style={{ width: '100vw', height: '100vh' }} className="bg-slate-900">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        
        // HAPUS prop 'fitView' dari sini
        // fitView 
        
        // GANTI DENGAN prop 'defaultViewport'
        defaultViewport={defaultViewport}
        panOnScrollMode={PanOnScrollMode.Horizontal}
        
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        panOnScroll={true}
        zoomOnScroll={false}
        panOnDrag={false}
        nodesDraggable={false}
        proOptions={{ hideAttribution: true }}
      >
        <Controls />
      </ReactFlow>
    </div>
  );
}
