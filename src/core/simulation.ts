import { nextInt, nextUint32 } from "./random.js";
import type { SimulationState } from "./state.js";

export const TICKS_PER_SECOND = 60;

export interface SimulationRandom {
  nextUint32(): number;
  nextInt(maxExclusive: number): number;
}

export interface SimulationContext {
  readonly state: SimulationState;
  readonly tick: number;
  readonly random: SimulationRandom;
}

export interface SimulationSystem {
  readonly id: string;
  readonly order?: number;
  beforeTick?(context: SimulationContext): void;
  update?(context: SimulationContext): void;
  afterTick?(context: SimulationContext): void;
}

export interface SimulationSnapshot {
  readonly tick: number;
  readonly characters: readonly SimulationState["characters"][number][];
  readonly vehicles: readonly SimulationState["vehicles"][number][];
  readonly objects: readonly SimulationState["objects"][number][];
}

function compareSystems(left: SimulationSystem, right: SimulationSystem): number {
  const leftOrder = left.order ?? 0;
  const rightOrder = right.order ?? 0;
  if (leftOrder !== rightOrder) {
    return leftOrder - rightOrder;
  }
  return left.id < right.id ? -1 : left.id > right.id ? 1 : 0;
}

export class Simulation {
  readonly state: SimulationState;
  private readonly systems = new Map<string, SimulationSystem>();

  constructor(state: SimulationState) {
    this.state = state;
  }

  registerSystem(system: SimulationSystem): void {
    if (system.id.trim().length === 0) {
      throw new TypeError("Simulation systems must have a non-empty id.");
    }
    if (this.systems.has(system.id)) {
      throw new Error(`A simulation system with id "${system.id}" is already registered.`);
    }
    if (system.order !== undefined && !Number.isSafeInteger(system.order)) {
      throw new RangeError("System order must be a safe integer.");
    }

    this.systems.set(system.id, system);
  }

  step(): void {
    if (!Number.isSafeInteger(this.state.tick) || this.state.tick >= Number.MAX_SAFE_INTEGER) {
      throw new RangeError("Simulation tick is outside the safe integer range.");
    }

    this.state.tick += 1;
    const context: SimulationContext = {
      state: this.state,
      tick: this.state.tick,
      random: {
        nextUint32: () => nextUint32(this.state.random),
        nextInt: (maxExclusive) => nextInt(this.state.random, maxExclusive)
      }
    };
    const systems = [...this.systems.values()].sort(compareSystems);

    for (const system of systems) {
      system.beforeTick?.(context);
    }
    for (const system of systems) {
      system.update?.(context);
    }
    for (const system of systems) {
      system.afterTick?.(context);
    }
  }

  snapshot(): SimulationSnapshot {
    return {
      tick: this.state.tick,
      characters: this.state.characters.map((character) => ({
        ...character,
        appearance: { ...character.appearance }
      })),
      vehicles: this.state.vehicles.map((vehicle) => ({
        ...vehicle,
        passengerIds: [...vehicle.passengerIds]
      })),
      objects: this.state.objects.map((object) => ({ ...object }))
    };
  }
}
