import assert from "node:assert/strict";
import test from "node:test";
import {
  createCharacter,
  createInitialSimulationState,
  createVehicle,
  generateCharacterAppearance,
  Simulation
} from "../dist/index.js";

test("seeded character generation is repeatable and uses only integer state", () => {
  const first = createInitialSimulationState(1234);
  const second = createInitialSimulationState(1234);

  const firstCharacter = createCharacter(first, 1_250, 2_500);
  const secondCharacter = createCharacter(second, 1_250, 2_500);

  assert.deepEqual(firstCharacter, secondCharacter);
  assert.deepEqual(
    generateCharacterAppearance(firstCharacter.seed),
    generateCharacterAppearance(secondCharacter.seed)
  );
  assert.ok(Number.isInteger(first.random.value));
});

test("systems run in stable order at fixed simulation ticks", () => {
  const simulation = new Simulation(createInitialSimulationState(12));
  const calls = [];

  simulation.registerSystem({
    id: "movement",
    order: 20,
    update: ({ tick }) => calls.push(`movement:${tick}`)
  });
  simulation.registerSystem({
    id: "clock",
    order: 10,
    beforeTick: ({ tick }) => calls.push(`before:${tick}`),
    update: ({ tick }) => calls.push(`clock:${tick}`),
    afterTick: ({ tick }) => calls.push(`after:${tick}`)
  });

  simulation.step();

  assert.equal(simulation.state.tick, 1);
  assert.deepEqual(calls, ["before:1", "clock:1", "movement:1", "after:1"]);
});

test("seeded simulations can be replayed from their serializable state", () => {
  const registerSystems = (simulation) => {
    simulation.registerSystem({
      id: "counter",
      update: ({ state, random }) => {
        state.extensions.counter = (state.extensions.counter ?? 0) + random.nextInt(100);
      }
    });
  };

  const uninterrupted = new Simulation(createInitialSimulationState(700));
  registerSystems(uninterrupted);
  const interrupted = new Simulation(createInitialSimulationState(700));
  registerSystems(interrupted);

  for (let tick = 0; tick < 10; tick += 1) {
    uninterrupted.step();
    interrupted.step();
  }

  const resumed = new Simulation(JSON.parse(JSON.stringify(interrupted.state)));
  registerSystems(resumed);
  for (let tick = 0; tick < 10; tick += 1) {
    uninterrupted.step();
    resumed.step();
  }

  createCharacter(uninterrupted.state, 1_000, 2_000);
  createCharacter(resumed.state, 1_000, 2_000);
  assert.deepEqual(resumed.state, uninterrupted.state);
});

test("simulation snapshots cannot mutate authoritative state", () => {
  const state = createInitialSimulationState(99);
  createCharacter(state, 0, 0);
  createVehicle(state, "sedan", 100, 200);
  const simulation = new Simulation(state);
  const snapshot = simulation.snapshot();

  snapshot.characters[0].appearance.hairColor = 0;
  snapshot.vehicles[0].passengerIds.push(123);

  assert.notEqual(state.characters[0].appearance.hairColor, 0);
  assert.deepEqual(state.vehicles[0].passengerIds, []);
});
