export const OBJECT_DEFINITIONS = {
  bed: { width: 1_400, height: 2_000, color: 0x806a9d },
  chair: { width: 600, height: 600, color: 0xb9824e },
  table: { width: 1_600, height: 1_000, color: 0x8c633e }
} as const;

export type ObjectDefinitionId = keyof typeof OBJECT_DEFINITIONS;
