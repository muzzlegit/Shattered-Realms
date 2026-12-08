import type { City } from "./city.types";
import type { Obsidian } from "./obsidian.types";
import type { Fraction, PlayerRace } from "./race.types";

export type Player = {
  id: string;
  name: string;
  race: PlayerRace;
  fraction: Fraction;
  obsidian: Obsidian;
  capitalId?: City["id"];
};
