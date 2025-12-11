import { DissonanceResponse, HamiltonianResponse, PsychometricsService, ReflectivityResponse } from '../lib/types';

export const mockPsychometricsService: PsychometricsService = {
    async getDissonance(actorA: string, actorB: string): Promise<DissonanceResponse> {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        const score = Math.random() * 2; // 0 to 2
        let interpretation = 'Low Friction';
        if (score > 1.5) interpretation = 'Critical Friction';
        else if (score > 0.8) interpretation = 'High Friction';

        return {
            actor_a: actorA,
            actor_b: actorB,
            dissonance_score: parseFloat(score.toFixed(2)),
            interpretation,
        };
    },

    async getHamiltonian(actorIds: string[]): Promise<HamiltonianResponse> {
        await new Promise((resolve) => setTimeout(resolve, 600));

        const kinetic = Math.random() * 5;
        const potential = Math.random() * 5;

        return {
            group_size: actorIds.length,
            energy: {
                total: parseFloat((kinetic + potential).toFixed(2)),
                kinetic: parseFloat(kinetic.toFixed(2)),
                potential: parseFloat(potential.toFixed(2)),
            },
        };
    },

    async getReflectivity(actorIds: string[]): Promise<ReflectivityResponse> {
        await new Promise((resolve) => setTimeout(resolve, 700));

        const size = actorIds.length;
        const matrix = Array(size)
            .fill(0)
            .map(() =>
                Array(size)
                    .fill(0)
                    .map(() => parseFloat(Math.random().toFixed(2)))
            );

        // Diagonal is usually 1.0 (Self-reflection)
        for (let i = 0; i < size; i++) {
            matrix[i][i] = 1.0;
        }

        return {
            actors: actorIds,
            matrix,
        };
    },
};
