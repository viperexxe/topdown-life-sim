import type { CharacterAppearance } from "../data/characters.js";
import type { ObjectDefinitionId } from "../data/objects.js";
import type { VehicleSpecId } from "../data/vehicles.js";
import { createRandomState, type RandomState } from "./random.js";

export type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue };

export interface CharacterEntity {
  id: number;
  seed: number;
  x: number;
  y: number;
  appearance: CharacterAppearance;
}

export interface VehicleEntity {
  id: number;
  specId: VehicleSpecId;
  x: number;
  y: number;
  angleMilliRadians: number;
  speed: number;
  fuel: number;
  driverId: number | null;
  passengerIds: number[];
}

export interface WorldObjectEntity {
  id: number;
  definitionId: ObjectDefinitionId;
  x: number;
  y: number;
  angleMilliRadians: number;
  variantSeed: number;
}

export interface SimulationState {
  tick: number;
  nextEntityId: number;
  random: RandomState;
  extensions: Record<string, JsonValue>;
  characters: CharacterEntity[];
  vehicles: VehicleEntity[];
  objects: WorldObjectEntity[];
}

export function createInitialSimulationState(seed: number): SimulationState {
  return {
    tick: 0,
    nextEntityId: 1,
    random: createRandomState(seed),
    extensions: {},
    characters: [],
    vehicles: [],
    objects: []
  };
}
