"use client";

import React, { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Text } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
/**
 * CyberNode: A single data point in the graph.
 * We utilize 'InstancedMesh' logic conceptually here via a group
 * for clarity, but for 10k+ nodes we would switch to true InstancedMesh.
 */
function CyberGraphScene() {
    // 1. Mock Data (Visual only for now)
    const data = useMemo(() => {
        return {
            dissonance: { score: 0.9 },
            hamiltonian: { energy: 100 },
            reflectivity: { matrix: [] }
        };
    }, []);

    // 2. Generate Random Nodes for "Visual Density"
    const nodeCount = 50;
    const nodes = useMemo(() => {
        return new Array(nodeCount).fill(0).map((_, i) => ({
            position: [
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15
            ] as [number, number, number],
            color: i % 2 === 0 ? "#00f3ff" : "#ff0055", // Cyan vs Magenta
            size: Math.random() * 0.5 + 0.1
        }));
    }, []);

    // 3. Animation Ref
    const groupRef = useRef<THREE.Group>(null);
    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.1; // Slow rotation
        }
    });

    return (
        <group ref={groupRef}>
            {/* Central "Hamiltonian" Core */}
            <mesh>
                <sphereGeometry args={[1.5, 32, 32]} />
                <meshStandardMaterial
                    color="#000000"
                    emissive="#5500ff"
                    emissiveIntensity={2}
                    roughness={0.1}
                    metalness={0.8}
                />
            </mesh>

            {/* Floating Data Nodes */}
            {nodes.map((node, i) => (
                <mesh key={i} position={node.position}>
                    <sphereGeometry args={[node.size, 16, 16]} />
                    <meshStandardMaterial
                        color="#111"
                        emissive={node.color}
                        emissiveIntensity={3} // High intensity triggers Bloom
                        toneMapped={false}
                    />
                </mesh>
            ))}

            {/* Connections (Lines) */}
            {nodes.slice(0, 20).map((node, i) => (
                <LineConnection key={i} start={[0, 0, 0]} end={node.position} color={node.color} />
            ))}
        </group>
    );
}

function LineConnection({ start, end, color }: { start: any, end: any, color: string }) {
    const ref = useRef<any>(null);
    // Simple line implementation
    const points = useMemo(() => [new THREE.Vector3(...start), new THREE.Vector3(...end)], [start, end]);

    return (
        <line>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[new Float32Array([...start, ...end]), 3]}
                />
            </bufferGeometry>
            <lineBasicMaterial color={color} transparent opacity={0.3} />
        </line>
    );
}

export default function CyberGraphPage() {
    return (
        <div className="w-full h-screen bg-black text-white overflow-hidden">
            {/* UI Overlay */}
            <div className="absolute top-0 left-0 z-10 p-8 pointer-events-none">
                <h1 className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">
                    PSYCHOMETRICS
                </h1>
                <div className="mt-4 flex gap-4 text-sm font-mono text-cyan-500/80">
                    <div>DISSONANCE: <span className="text-white">CRITICAL</span></div>
                    <div>ENTROPY: <span className="text-white">STABLE</span></div>
                </div>
            </div>

            {/* 3D Scene */}
            <Canvas camera={{ position: [0, 0, 20], fov: 45 }}>
                <color attach="background" args={['#050510']} />

                {/* Lighting */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />

                {/* The Content */}
                <CyberGraphScene />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                {/* Post Processing Pipeline */}
                <EffectComposer>
                    <Bloom
                        luminanceThreshold={1} // Only very bright things glow
                        mipmapBlur
                        intensity={1.5}
                        radius={0.6}
                    />
                    <Noise opacity={0.05} />
                    <Vignette eskil={false} offset={0.1} darkness={1.1} />
                </EffectComposer>

                <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
}
