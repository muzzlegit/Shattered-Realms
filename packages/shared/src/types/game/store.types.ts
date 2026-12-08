import type { SchedulerStore } from "@/game/infrastructure/scheduler/scheduler.types";
import type { Visibility } from "@/game/systems/visibility/visibility.types";
import type { StoreApi } from "zustand";
import type { City } from "./city.types";
import type { Player } from "./player.types";
import type { Ruin } from "./ruin.types";
import type { Field, Kingdom } from "./world.types";

export type GameState = {
  world: WorldStore;
  entities: EntitiesStore;
  systems: SystemsStore;
  player: Player | null;
};

// WORLD
export type WorldStore = {
  kingdoms: KingdomsStore;
  fields: FieldsStore;
  cities: CitiesStore;
};

// ENTITIES
export type EntitiesStore = {
  ruins: RuinsStore;
};

// SYSTEMS
export type SystemsStore = {
  visibility: Visibility;
  scheduler: SchedulerStore;
};

export type KingdomsStore = Map<Kingdom["id"], Kingdom>;
export type FieldsStore = Map<Field["id"], Field>;
export type CitiesStore = Map<City["id"], City>;
export type RuinsStore = Map<Ruin["id"], Ruin>;

export type CreateGameStore = {
  state: GameState;

  world: {
    get: () => WorldStore;
    set: (world: WorldStore) => void;
    getByKey: <K extends keyof WorldStore>(key: K) => WorldStore[K];
    setByKey: <K extends keyof WorldStore>(key: K, data: WorldStore[K]) => void;
    updateByKey: <K extends keyof WorldStore>(
      key: K,
      updater: (items: WorldStore[K]) => void,
    ) => void;
  };

  entities: {
    get: () => EntitiesStore;
    set: (entities: EntitiesStore) => void;
    getByKey: <K extends keyof EntitiesStore>(key: K) => EntitiesStore[K];
    setByKey: <K extends keyof EntitiesStore>(key: K, data: EntitiesStore[K]) => void;
    updateByKey: <K extends keyof EntitiesStore>(
      key: K,
      updater: (items: EntitiesStore[K]) => void,
    ) => void;
  };

  systems: {
    get: () => SystemsStore;
    set: (systems: SystemsStore) => void;
    getByKey: <K extends keyof SystemsStore>(key: K) => SystemsStore[K];
    setByKey: <K extends keyof SystemsStore>(key: K, data: SystemsStore[K]) => void;
    updateByKey: <K extends keyof SystemsStore>(
      key: K,
      updater: (items: SystemsStore[K]) => void,
    ) => void;
  };

  player: {
    get: () => Player | null;
    set: (player: Player | null) => void;
  };
};

export type GameStore = StoreApi<CreateGameStore>;
