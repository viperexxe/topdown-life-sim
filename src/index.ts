export {
  createCharacter,
  createVehicle,
  createWorldObject,
  generateCharacterAppearance
} from "./core/entities.js";
export { createRandomState, nextInt, nextUint32 } from "./core/random.js";
export { Simulation, TICKS_PER_SECOND } from "./core/simulation.js";
export type {
  SimulationContext,
  SimulationRandom,
  SimulationSnapshot,
  SimulationSystem
} from "./core/simulation.js";
export { createInitialSimulationState } from "./core/state.js";
export type {
  CharacterEntity,
  JsonValue,
  SimulationState,
  VehicleEntity,
  WorldObjectEntity
} from "./core/state.js";
export { CHARACTER_CATALOG } from "./data/characters.js";
export type { BodyShapeId, CharacterAppearance, HairStyleId } from "./data/characters.js";
export { OBJECT_DEFINITIONS } from "./data/objects.js";
export type { ObjectDefinitionId } from "./data/objects.js";
export { VEHICLE_SPECS } from "./data/vehicles.js";
export type { VehicleClass, VehicleSpecId } from "./data/vehicles.js";
