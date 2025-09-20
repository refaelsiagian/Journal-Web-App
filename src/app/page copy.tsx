// Wajib ada di baris paling atas untuk komponen yang menggunakan hooks (interaktif)
"use client";

import React from 'react';
// Import komponen utama dan hook dari React Flow
import ReactFlow, {
    useNodesState,
    useEdgesState,
    Background,   // Komponen untuk background (titik-titik)
    Controls,     // Komponen untuk kontrol zoom
    MiniMap,      // Komponen untuk minimap
} from 'reactflow';

// JANGAN LUPA import CSS bawaan React Flow
import 'reactflow/dist/style.css';

// 1. Definisikan data awal untuk node-node kita
// Ini adalah data JSON yang Anda sebutkan
const initialNodes = [
    {
        id: '1',
        position: { x: 0, y: 150 },
        // Data yang akan ditampilkan di dalam node
        data: { label: 'Awalnya punya ide buat Cosmic Journal.' },
        // Styling menggunakan class Tailwind CSS
        className: 'bg-slate-800 text-white border-2 border-cyan-400 rounded-lg p-4 shadow-lg',
    },
    {
        id: '2',
        position: { x: 350, y: 150 },
        data: { label: 'Mikirin teknisnya, enaknya pakai Next.js dan React Flow.' },
        className: 'bg-slate-800 text-white border-2 border-cyan-400 rounded-lg p-4 shadow-lg',
    },
    {
        id: '3',
        position: { x: 350, y: 300 },
        data: { label: "Untuk feel 'melayang', kayaknya butuh Framer Motion." },
        // Contoh node dengan warna berbeda untuk cabang baru
        className: 'bg-slate-800 text-white border-2 border-fuchsia-500 rounded-lg p-4 shadow-lg',
    },
    {
        id: '4',
        position: { x: 700, y: 150 },
        data: { label: 'Sekarang mulai bikin UI-nya. Let\'s go!' },
        className: 'bg-cyan-500 text-slate-900 font-bold rounded-lg p-4 shadow-lg',
    },
];

// 2. Definisikan garis penghubung (edges) antar node
const initialEdges = [
    // Garis dari node '1' ke '2'
    { id: 'e1-2', source: '1', target: '2', animated: true, type: 'smoothstep' },
    // Garis dari node '1' ke '3' (ini adalah percabangan)
    { id: 'e1-3', source: '1', target: '3', animated: true, type: 'smoothstep' },
    // Garis dari node '2' ke '4'
    { id: 'e2-4', source: '2', target: '4', animated: true, type: 'smoothstep' },
];

// 3. Buat komponen utama untuk halaman ini
export default function JournalPage() {
    // Hook dari React Flow untuk mengelola state node & edge
    // Ini membuat node bisa di-drag, di-select, dll.
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    return (
        // Kita buat container utama setinggi layar penuh
        <div style={{ width: '100vw', height: '100vh' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView // Otomatis atur view agar semua node terlihat saat pertama kali load
            >
                {/* Komponen tambahan untuk mempercantik dan mempermudah navigasi */}
                <Controls />
                <MiniMap nodeColor="#0891b2" nodeStrokeWidth={3} zoomable pannable />
                <Background variant="dots" gap={12} size={1} />
            </ReactFlow>
        </div>
    );
}