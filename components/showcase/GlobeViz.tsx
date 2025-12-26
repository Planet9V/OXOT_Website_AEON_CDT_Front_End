"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
// import ThreeGlobe from "three-globe"; // Imported dynamically
import * as THREE from "three";

// We extend the R3F catalog to include 'threeGlobe' if using r3f-globe directly,
// but for maximum control and stability given the new dependencies,
// we will construct it imperatively and attach it to the scene graph.

export function GlobeViz() {
    const globeRef = useRef<ThreeGlobe>(null);
    const groupRef = useRef<THREE.Group>(null);

    // 1. Initialize Globe
    useEffect(() => {
        if (!globeRef.current && groupRef.current) {
            import("three-globe").then(({ default: ThreeGlobe }) => {
                const globe = new ThreeGlobe()
                    .globeImageUrl('//unpkg.com/three-globe/example/img/earth-dark.jpg')
                    .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
                    .arcsData(generateArcs(20))
                    .arcColor(() => "#00ffff")
                    .arcDashLength(0.4)
                    .arcDashGap(0.2)
                    .arcDashAnimateTime(1500)
                    .arcStroke(0.5)
                    .hexBinPointsData(generatePoints(500))
                    .hexBinPointWeight('weight')
                    .hexBinResolution(4)
                    .hexMargin(0.2)
                    .hexBinMerge(true) // Performance
                    .hexTopColor(() => "#ff0055")
                    .hexSideColor(() => "#550022");

                globeRef.current = globe;
                groupRef.current?.add(globe);
            });
        }
    }, []);

    // 2. Animate Rotation
    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.001;
        }
    });

    return (
        <group ref={groupRef} position={[0, -20, -50]} scale={[0.5, 0.5, 0.5]}>
            {/* Lights specific to the globe */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[-10, 10, 5]} intensity={2} color="#00ffff" />
            <directionalLight position={[10, 5, -5]} intensity={2} color="#ff0055" />
        </group>
    );
}

// Helpers
function generateArcs(count: number) {
    return Array.from({ length: count }, () => {
        const lat = (Math.random() - 0.5) * 160;
        const lng = (Math.random() - 0.5) * 360;
        return {
            startLat: lat,
            startLng: lng,
            endLat: lat + (Math.random() - 0.5) * 30,
            endLng: lng + (Math.random() - 0.5) * 60,
        };
    });
}
function generatePoints(count: number) {
    return Array.from({ length: count }, () => ({
        lat: (Math.random() - 0.5) * 180,
        lng: (Math.random() - 0.5) * 360,
        weight: Math.random()
    }));
}
