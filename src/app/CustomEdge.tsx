"use client";

import React from 'react';
import { EdgeProps } from 'reactflow';

export default function CustomEdge({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    style = {},
    markerEnd,
}: EdgeProps) {

    // ==========================================================
    // ATUR UKURAN SUDUT SIKU DI SINI
    // Semakin besar, semakin besar radius belokannya.
    const cornerRadius = 80;
    // ==========================================================

    // Titik siku imajiner (tempat garis vertikal dan horizontal bertemu)
    const cornerX = sourceX;
    const cornerY = targetY;

    // Menentukan arah belokan (ke atas atau ke bawah)
    const isBendingDown = sourceY < targetY;

    // Menghitung titik kontrol baru berdasarkan titik siku
    // Titik kontrol 1: Berada di garis vertikal sebelum siku
    const controlX1 = cornerX;
    const controlY1 = isBendingDown ? cornerY - cornerRadius : cornerY + cornerRadius;

    // Titik kontrol 2: Berada di garis horizontal setelah siku
    const controlX2 = isBendingDown ? cornerX + cornerRadius : cornerX + cornerRadius;
    const controlY2 = cornerY;

    // Membuat path baru:
    // 1. L (Line To): Gambar garis lurus dari titik awal ke awal belokan.
    // 2. Q (Quadratic To): Gambar kurva belokan.
    // 3. L (Line To): Gambar garis lurus dari akhir belokan ke titik tujuan.
    const edgePath = `M ${sourceX},${sourceY} L ${controlX1},${controlY1} Q ${cornerX},${cornerY} ${controlX2},${controlY2} L ${targetX},${targetY}`;

    return (
        <path
            id={id}
            style={style}
            className="react-flow__edge-path"
            d={edgePath}
            markerEnd={markerEnd}
        />
    );
}