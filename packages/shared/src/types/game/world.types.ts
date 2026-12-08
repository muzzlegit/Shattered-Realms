import type { DOMAIN_TYPES, TERRAIN_TYPES } from "@/shared/constants";
import type { Ruin, RuinSnapshot } from "./ruin.types";

export type Kingdom = {
  id: string;
  coordinates: KingdomCoordinates;
};
export type KingdomCoordinates = { x: number; y: number };

export type KingdomLayer = keyof Field["domains"];

export type Field = {
  id: string;
  index: number;
  kingdomId: string;
  terrain: TerrainType;
  cells: FieldCells;
  domains: FieldDomains;
};

export type Cell = { id: string };

export type FieldCells = {
  villages: Cell[][];
  city: Cell[];
};

export type FieldDomain = {
  id: string;
  type: DomainType;
} | null;

export type FieldDomains = {
  world: Domain | null;
  underworld: Domain | null;
};

export type Domain = {
  id: string;
  type: DomainType;
};

export type DomainType = (typeof DOMAIN_TYPES)[number];

export type DomainEntity = Ruin;

export type TimedDomain = {
  id: string;
  expiresAt: number;
  location: DomainLocation;
};

export type DomainLocation = {
  fieldId: Field["id"];
  layer: KingdomLayer;
};

export type TerrainType = (typeof TERRAIN_TYPES)[number];

export type MagicDome =
  | "magicResistance"
  | "antiMagic"
  | "absoluteProtection"
  | null;

export type KingdomSnapshot = FieldSnapshot[];

export type FieldSnapshot = {
  id: string;
  index: number;
  terrain: TerrainType;
  cells: number | null;
  layer: KingdomLayer;
  domain: DomainSnapshot | null;
};

export type DomainSnapshot = RuinSnapshot;
