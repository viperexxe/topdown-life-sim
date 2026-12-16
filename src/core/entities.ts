import { CHARACTER_CATALOG, type CharacterAppearance } from "../data/characters.js";
import { OBJECT_DEFINITIONS, type ObjectDefinitionId } from "../data/objects.js";
import { VEHICLE_SPECS, type VehicleSpecId } from "../data/vehicles.js";
import { createRandomState, nextInt, nextUint32 } from "./random.js";
import type {
  CharacterEntity,
  SimulationState,
  VehicleEntity,
  WorldObjectEntity
} from "./state.js";

function choose<T>(values: readonly T[], random: ReturnType<typeof createRandomState>): T {
  const value = values[nextInt(random, values.length)];
  if (value === undefined) {
    throw new Error("Cannot choose from an empty catalog.");
  }
  return value;
}

function validatePosition(x: number, y: number): void {
  if (!Number.isSafeInteger(x) || !Number.isSafeInteger(y)) {
    throw new RangeError("Entity positions must be safe integers.");
  }
}

function allocateEntityId(state: SimulationState): number {
  if (!Number.isSafeInteger(state.nextEntityId) || state.nextEntityId < 1) {
    throw new RangeError("nextEntityId must be a positive safe integer.");
  }

  const id = state.nextEntityId;
  state.nextEntityId += 1;
  return id;
}

export function generateCharacterAppearance(seed: number): CharacterAppearance {
  const random = createRandomState(seed);
  const bodyShape = choose(CHARACTER_CATALOG.bodyShapes, random);

  return {
    bodyShapeId: bodyShape.id,
    skinTone: choose(CHARACTER_CATALOG.skinTones, random),
    hairStyleId: choose(CHARACTER_CATALOG.hairStyles, random),
    hairColor: choose(CHARACTER_CATALOG.hairColors, random),
    clothingColor: choose(CHARACTER_CATALOG.clothingColors, random)
  };
}

export function createCharacter(state: SimulationState, x: number, y: number): CharacterEntity {
  validatePosition(x, y);
  const seed = nextUint32(state.random);
  const character: CharacterEntity = {
    id: allocateEntityId(state),
    seed,
    x,
    y,
    appearance: generateCharacterAppearance(seed)
  };
  state.characters.push(character);
  return character;
}

export function createVehicle(
  state: SimulationState,
  specId: VehicleSpecId,
  x: number,
  y: number
): VehicleEntity {
  validatePosition(x, y);
  const spec = VEHICLE_SPECS[specId];
  if (!spec) {
    throw new RangeError(`Unknown vehicle spec: ${specId}`);
  }

  const vehicle: VehicleEntity = {
    id: allocateEntityId(state),
    specId,
    x,
    y,
    angleMilliRadians: 0,
    speed: 0,
    fuel: 10_000,
    driverId: null,
    passengerIds: []
  };
  state.vehicles.push(vehicle);
  return vehicle;
}

export function createWorldObject(
  state: SimulationState,
  definitionId: ObjectDefinitionId,
  x: number,
  y: number
): WorldObjectEntity {
  validatePosition(x, y);
  if (!OBJECT_DEFINITIONS[definitionId]) {
    throw new RangeError(`Unknown object definition: ${definitionId}`);
  }

  const object: WorldObjectEntity = {
    id: allocateEntityId(state),
    definitionId,
    x,
    y,
    angleMilliRadians: 0,
    variantSeed: nextUint32(state.random)
  };
  state.objects.push(object);
  return object;
}
