export interface Actor {
    id: string;
    name: string;
    role: string;
}

export interface DissonanceResponse {
    actor_a: string;
    actor_b: string;
    dissonance_score: number;
    interpretation: string;
}

export interface HamiltonianResponse {
    group_size: number;
    energy: {
        total: number;
        kinetic: number;
        potential: number;
    };
}

export interface ReflectivityResponse {
    actors: string[];
    matrix: number[][]; // [row][col] influence of col on row
}

export interface PsychometricsService {
    getDissonance(actorA: string, actorB: string): Promise<DissonanceResponse>;
    getHamiltonian(actorIds: string[]): Promise<HamiltonianResponse>;
    getReflectivity(actorIds: string[]): Promise<ReflectivityResponse>;
}
