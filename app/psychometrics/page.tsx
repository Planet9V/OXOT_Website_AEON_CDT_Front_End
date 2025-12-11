'use client';

import { useState } from 'react';
import { mockPsychometricsService } from '@/services/mockApi';
import { DissonanceResponse, HamiltonianResponse, ReflectivityResponse } from '@/lib/types';

export default function PsychometricsDebugger() {
    const [dissonance, setDissonance] = useState<DissonanceResponse | null>(null);
    const [hamiltonian, setHamiltonian] = useState<HamiltonianResponse | null>(null);
    const [reflectivity, setReflectivity] = useState<ReflectivityResponse | null>(null);
    const [loading, setLoading] = useState(false);

    const runTests = async () => {
        setLoading(true);
        try {
            const d = await mockPsychometricsService.getDissonance('APT29', 'CISO_Jim');
            setDissonance(d);

            const h = await mockPsychometricsService.getHamiltonian(['Alice', 'Bob', 'Charlie']);
            setHamiltonian(h);

            const r = await mockPsychometricsService.getReflectivity(['Alice', 'Bob', 'Charlie']);
            setReflectivity(r);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-200 p-8 font-mono">
            <h1 className="text-3xl font-bold mb-6 text-emerald-400">Psychometrics / Debugger</h1>

            <button
                onClick={runTests}
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded disabled:opacity-50 mb-8"
            >
                {loading ? 'Running Simulation...' : 'Run Diagnostics'}
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Dissonance Card */}
                <div className="p-4 border border-neutral-800 rounded bg-neutral-900">
                    <h2 className="text-xl font-semibold mb-4 text-rose-400">Dissonance</h2>
                    {dissonance ? (
                        <pre className="text-xs">{JSON.stringify(dissonance, null, 2)}</pre>
                    ) : (
                        <div className="text-neutral-600 italic">No data</div>
                    )}
                </div>

                {/* Hamiltonian Card */}
                <div className="p-4 border border-neutral-800 rounded bg-neutral-900">
                    <h2 className="text-xl font-semibold mb-4 text-amber-400">Hamiltonian</h2>
                    {hamiltonian ? (
                        <pre className="text-xs">{JSON.stringify(hamiltonian, null, 2)}</pre>
                    ) : (
                        <div className="text-neutral-600 italic">No data</div>
                    )}
                </div>

                {/* Reflectivity Card */}
                <div className="p-4 border border-neutral-800 rounded bg-neutral-900">
                    <h2 className="text-xl font-semibold mb-4 text-blue-400">Reflectivity</h2>
                    {reflectivity ? (
                        <pre className="text-xs">{JSON.stringify(reflectivity, null, 2)}</pre>
                    ) : (
                        <div className="text-neutral-600 italic">No data</div>
                    )}
                </div>
            </div>
        </div>
    );
}
