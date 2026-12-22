import { madagascar } from './madagascar';
import { iceland } from './iceland';
import { boraBora } from './boraBora';
import { socotra } from './socotra';
import { greenland } from './greenland';

export const BASE_ISLANDS = [madagascar, iceland, boraBora, socotra, greenland];

export function collectAllSpecies(islands) {
  const list = [];
  islands.forEach((island) => {
    (island.species || []).forEach((sp) => {
      list.push({
        ...sp,
        islandId: island.id,
        islandName: island.name,
        islandBiome: island.biome,
        islandOcean: island.ocean
      });
    });
  });
  return list;
}
