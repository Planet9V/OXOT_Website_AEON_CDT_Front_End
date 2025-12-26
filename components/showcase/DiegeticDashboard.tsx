"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { ResponsiveLine } from "@nivo/line";
import { ResponsivePie } from "@nivo/pie";

// Mock Data for Nivo
const lineData = [
    {
        id: "dissonance",
        color: "hsl(320, 70%, 50%)",
        data: Array.from({ length: 15 }, (_, i) => ({
            x: i,
            y: 50 + Math.random() * 50
        }))
    },
    {
        id: "entropy",
        color: "hsl(180, 70%, 50%)",
        data: Array.from({ length: 15 }, (_, i) => ({
            x: i,
            y: 20 + Math.random() * 30
        }))
    }
];

const pieData = [
    { "id": "secure", "label": "Secure", "value": 320, "color": "hsl(160, 70%, 50%)" },
    { "id": "vulnerable", "label": "Vuln", "value": 85, "color": "hsl(30, 70%, 50%)" },
    { "id": "breached", "label": "Critical", "value": 25, "color": "hsl(0, 70%, 50%)" }
];

const MyTheme = {
    axis: {
        ticks: { text: { fill: "#aaa" } },
        legend: { text: { fill: "#eee" } }
    },
    grid: {
        line: { stroke: "#444" }
    },
    text: { fill: "#fff" }
};

export function DiegeticDashboard({ position, rotation }: { position: [number, number, number], rotation: [number, number, number] }) {
    // Using <Html transform> makes the DOM element behave like a 3D object
    return (
        <group position={position} rotation={rotation}>
            {/* Physical Backplate for the UI */}
            <mesh position={[0, 0, -0.05]}>
                <planeGeometry args={[11, 7]} />
                <meshStandardMaterial
                    color="#000000"
                    transparent
                    opacity={0.8}
                    metalness={0.8}
                    roughness={0.2}
                    side={2} // Double side
                />
            </mesh>

            {/* Interactive HTML Content */}
            <Html transform occlude scale={0.5} style={{ pointerEvents: 'auto' }}>
                <div className="w-[800px] h-[500px] bg-black/50 border border-cyan-500/50 backdrop-blur-md rounded-xl p-6 shadow-[0_0_30px_rgba(0,255,255,0.2)] text-white font-mono select-none">
                    <div className="flex justify-between items-center mb-6 border-b border-cyan-500/30 pb-2">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <span className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                            SYSTEM STATUS: LIVE
                        </h2>
                        <span className="text-xs text-cyan-400">Services_62443 // MON</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 h-[380px]">
                        {/* Panel 1: Psychometrics (Line) */}
                        <div className="bg-black/40 rounded-lg p-2 flex flex-col">
                            <h3 className="text-sm text-gray-400 mb-2">Psychometric Dissonance</h3>
                            <div className="flex-1">
                                {typeof window !== 'undefined' && (
                                    <ResponsiveLine
                                        data={lineData}
                                        margin={{ top: 10, right: 20, bottom: 30, left: 30 }}
                                        theme={MyTheme}
                                        curve="monotoneX"
                                        enablePoints={false}
                                        enableGridX={false}
                                        colors={{ scheme: 'nivo' }}
                                        axisBottom={{ tickSize: 0, tickPadding: 10 }}
                                        axisLeft={{ tickSize: 0, tickPadding: 10 }}
                                    />
                                )}
                            </div>
                        </div>

                        {/* Panel 2: Threat Analysis (Pie) */}
                        <div className="bg-black/40 rounded-lg p-2 flex flex-col">
                            <h3 className="text-sm text-gray-400 mb-2">Asset Health Distribution</h3>
                            <div className="flex-1">
                                {typeof window !== 'undefined' && (
                                    <ResponsivePie
                                        data={pieData}
                                        margin={{ top: 10, right: 30, bottom: 30, left: 30 }}
                                        innerRadius={0.6}
                                        padAngle={0.7}
                                        cornerRadius={3}
                                        activeOuterRadiusOffset={4}
                                        colors={{ datum: 'data.color' }}
                                        theme={MyTheme}
                                        enableArcLinkLabels={false}
                                        arcLabelsSkipAngle={10}
                                        arcLabelsTextColor="#000"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </Html>
        </group>
    );
}
