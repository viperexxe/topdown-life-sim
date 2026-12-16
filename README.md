# Top-down Life Sim

A TypeScript-based top-down life simulation prototype focused on deterministic,
procedurally rendered characters and a simulation that can be extended with
independent systems.

## Core architecture

- `src/core` is headless and owns the authoritative simulation state.
- The simulation advances only through fixed ticks (`60` ticks per second);
  coordinates, speeds, angles, and catalog values use integer units.
- Random choices use a serializable seeded PRNG state. Do not use
  `Math.random()` in simulation code.
- Systems extend the simulation through ordered `beforeTick`, `update`, and
  `afterTick` hooks. Systems with the same order run by their stable ID; each
  system can keep serializable state under its own key in `state.extensions`.
- `snapshot()` returns detached state for future renderers; rendering must not
  write back into the simulation.
- Character appearance, vehicle specifications, and object definitions come
  from data catalogs rather than per-instance drawing code.

Needs and decision-making AI are intentionally not implemented yet. They can
later be added as independent simulation systems.

## Development

```sh
npm install
npm test
```

`npm run build` type-checks and compiles the headless core to `dist/`.

## Licensing

- Source code is licensed under the EUPL-1.2-or-later. See [LICENSE](LICENSE).
- Project documentation and original visual assets are licensed under
  CC BY 4.0. See [LICENSE-CC-BY-4.0](LICENSE-CC-BY-4.0).

Third-party assets and dependencies retain their own licenses. Their license
terms must be documented separately when they are added.
