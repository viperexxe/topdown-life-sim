export interface RandomState {
  value: number;
}

export function createRandomState(seed: number): RandomState {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffff_ffff) {
    throw new RangeError("Seed must be an unsigned 32-bit integer.");
  }

  return { value: seed };
}

export function nextUint32(random: RandomState): number {
  let value = (random.value + 0x6d2b_79f5) >>> 0;
  random.value = value;

  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  return (value ^ (value >>> 14)) >>> 0;
}

export function nextInt(random: RandomState, maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive < 1 || maxExclusive > 0x1_0000_0000) {
    throw new RangeError("maxExclusive must be an integer from 1 to 2^32.");
  }

  const limit = Math.floor(0x1_0000_0000 / maxExclusive) * maxExclusive;
  let value = nextUint32(random);

  while (value >= limit) {
    value = nextUint32(random);
  }

  return value % maxExclusive;
}
