import type { Player } from "./player.types";
import type { Resources } from "./resource.types";
import type { Field, Kingdom, KingdomCoordinates } from "./world.types";

export type CityType = "capital" | "common";
export type CityLevel = 1 | 2 | 3 | 4 | 5;
export type CityCoordinates = KingdomCoordinates & { z: Field["index"] };

export type City = {
  id: string;
  fieldId: Field["id"];
  kingdomId: Kingdom["id"];
  playerId: Player["id"];
  type: CityType;
  level: CityLevel;
  coordinates: CityCoordinates;
  resources: Resources;
  maxCellsQuantity: number;
  maxLevel: CityLevel;
  cells: {
    villages: [];
    city: [];
  };
  isGateOpen: boolean;
};
