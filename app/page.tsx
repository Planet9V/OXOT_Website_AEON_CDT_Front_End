"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, PerspectiveCamera } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import { GlobeViz } from "@/components/showcase/GlobeViz";
import { DiegeticDashboard } from "@/components/showcase/DiegeticDashboard";

export default function Home() {
  return (
    <div className="w-full h-screen bg-black overflow-hidden relative">

      {/* 2D Overlay for Branding */}
      <div className="absolute top-8 left-8 z-10 pointer-events-none">
        <h1 className="text-5xl font-black text-white tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">
          AEON <span className="text-cyan-400">CYBER</span> TWIN
        </h1>
        <p className="text-cyan-600/80 font-mono mt-2 text-sm tracking-widest uppercase">
          Digital Twin Interface // v3.0.0
        </p>
      </div>

      <div className="absolute bottom-8 right-8 z-10 pointer-events-none text-right">
        <div className="flex gap-2 justify-end mb-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
          <span className="text-xs font-mono text-green-500">SYSTEM NOMINAL</span>
        </div>
        <p className="text-gray-600 text-[10px] font-mono max-w-xs">
          Global Monitoring Active. Threat detection heuristics running on E30 Engine.
          Speckle stream connected. Neo4j graph synchronized.
        </p>
      </div>

      {/* 3D Scene */}
      <Canvas>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={45} />
          <color attach="background" args={['#020205']} />

          {/* Environmental Lighting */}
          <ambientLight intensity={1.5} />
          <pointLight position={[20, 20, 20]} intensity={2} color="#00ffff" />
          <pointLight position={[-20, -10, 10]} intensity={1} color="#ff00aa" />

          {/* The Content */}
          <group position={[0, -2, 0]}>
            <GlobeViz />
          </group>

          <group position={[0, 1, 0]}>
            <DiegeticDashboard position={[0, 0, 0]} rotation={[0, 0, 0]} />
          </group>

          {/* Background */}
          <Stars radius={200} depth={100} count={5000} factor={4} saturation={0} fade speed={1} />

          {/* Post Processing */}
          <EffectComposer>
            <Bloom
              luminanceThreshold={0.2}
              mipmapBlur
              intensity={0.8}
              radius={0.5}
            />
            <Noise opacity={0.03} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>

          {/* Controls */}
          <OrbitControls
            enablePan={false}
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 3}
            maxDistance={30}
            minDistance={5}
          // autoRotate // Optional: slight rotation
          // autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
