export const VEHICLE_SPECS = {
  bicycle: {
    vehicleClass: "bike",
    maxSpeed: 3_000,
    acceleration: 80,
    deceleration: 160,
    turnRateMilliRadians: 120,
    seats: 1,
    cargoCapacity: 1_000,
    fuelConsumption: 0
  },
  sedan: {
    vehicleClass: "sedan",
    maxSpeed: 8_000,
    acceleration: 120,
    deceleration: 240,
    turnRateMilliRadians: 70,
    seats: 5,
    cargoCapacity: 2_000,
    fuelConsumption: 4
  },
  van: {
    vehicleClass: "van",
    maxSpeed: 6_000,
    acceleration: 90,
    deceleration: 200,
    turnRateMilliRadians: 50,
    seats: 8,
    cargoCapacity: 8_000,
    fuelConsumption: 7
  }
} as const;

export type VehicleSpecId = keyof typeof VEHICLE_SPECS;
export type VehicleClass = (typeof VEHICLE_SPECS)[VehicleSpecId]["vehicleClass"];
