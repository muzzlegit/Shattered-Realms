import type { SchedulerStorage } from "@/game/infrastructure/scheduler/scheduler.types";
import type { Visibility } from "@/game/systems/visibility/visibility.types";
import type { City } from "./city.types";
import type { Player } from "./player.types";
import type { Ruin } from "./ruin.types";
import type { User } from "./user.types";
import type { Field, Kingdom } from "./world.types";

export type GlobalStorage = {
  users: UsersStorage;
  players: PlayersStorage;
  kingdoms: KingdomsStorage;
  fields: FieldsStorage;
  cities: CitiesStorage;
  ruins: RuinsStorage;
  visibility: Visibility;
  scheduler: SchedulerStorage;
};

export type UsersStorage = User[];
export type PlayersStorage = Player[];
export type KingdomsStorage = Kingdom[];
export type CitiesStorage = City[];
export type FieldsStorage = Field[];
export type RuinsStorage = Ruin[];
