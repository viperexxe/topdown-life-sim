export const CHARACTER_CATALOG = {
  bodyShapes: [
    { id: "compact", width: 360, height: 620 },
    { id: "average", width: 420, height: 700 },
    { id: "broad", width: 500, height: 700 }
  ],
  skinTones: [0xf1c8a5, 0xd9a078, 0xa96f4d, 0x70452f],
  hairStyles: ["short", "long", "curly", "bald"],
  hairColors: [0x30221c, 0x75502e, 0xc49a52, 0x9b3c32, 0x34383e],
  clothingColors: [0x4777b8, 0xb94f55, 0x668d5d, 0xd09a40, 0x765d9c]
} as const;

export type BodyShapeId = (typeof CHARACTER_CATALOG.bodyShapes)[number]["id"];
export type HairStyleId = (typeof CHARACTER_CATALOG.hairStyles)[number];

export interface CharacterAppearance {
  bodyShapeId: BodyShapeId;
  skinTone: number;
  hairStyleId: HairStyleId;
  hairColor: number;
  clothingColor: number;
}
