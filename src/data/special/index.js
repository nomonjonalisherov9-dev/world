import { bermuda } from './bermuda';
import { amazon } from './amazon';

export const BASE_SPECIAL_REGIONS = [bermuda, amazon];
export const SPECIAL_REGIONS = BASE_SPECIAL_REGIONS;

export function collectSpecialSpecies(regions) {
  const list = [];
  regions.forEach((region) => {
    (region.species || []).forEach((sp) => {
      list.push({
        ...sp,
        islandId: region.id,
        islandName: region.name,
        islandBiome: region.biome,
        islandOcean: region.ocean,
        regionType: 'special',
        routePath: `/special/${region.id}`
      });
    });
  });
  return list;
}
