import { madagascar } from './madagascar';
import { iceland } from './iceland';
import { boraBora } from './boraBora';
import { socotra } from './socotra';
import { greenland } from './greenland';
import { PACIFIC_ISLANDS } from './pacific';
import { INDIAN_ISLANDS } from './indian';
import { MALAY_ISLANDS } from './malay';
import { ATLANTIC_ISLANDS } from './atlantic';
import { AMERICAS_ISLANDS } from './americas';
import { MEDITERRANEAN_ISLANDS } from './mediterranean';

export const BASE_ISLANDS = [
  madagascar,
  iceland,
  boraBora,
  socotra,
  greenland,
  ...PACIFIC_ISLANDS,
  ...INDIAN_ISLANDS,
  ...MALAY_ISLANDS,
  ...ATLANTIC_ISLANDS,
  ...AMERICAS_ISLANDS,
  ...MEDITERRANEAN_ISLANDS
];

export const ISLANDS = BASE_ISLANDS;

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
