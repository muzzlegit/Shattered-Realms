import type {
  Fraction,
  PlayerRace,
  Race,
  TerrainType,
} from "@/shared/types/game";

// РАСИ
export const RACES = [
  "demons",
  "drows",
  "undeads",
  "chimeras",
  "humans",
  "elfs",
  "wizards",
  "monsters",
  "castleMonsters",
  "elementals",
] as const;

export const PLAYER_AVAILABLE_RACES = [
  "demons",
  "drows",
  "undeads",
  "chimeras",
  "humans",
  "elfs",
  "wizards",
  "elementals",
] as const;

// ФРАКЦІЇ
export const RACE_TO_FRACTION: Record<Race[number], Fraction> = {
  demons: "dark",
  drows: "dark",
  undeads: "dark",
  chimeras: "dark",

  humans: "light",
  elfs: "light",
  wizards: "light",
};

// ТЕРАЙН
export const RACE_TO_TERRAIN: Record<PlayerRace, TerrainType> = {
  chimeras: "deadLand",
  demons: "deadLand",
  drows: "cursedForest",
  undeads: "cursedForest",
  elfs: "magicForest",
  wizards: "magicForest",
  humans: "hollyLand",
  elementals: "hollyLand",
};
