export function tr3(uz, en, ru) {
  return { uz, en, ru };
}

export function mkSpecies({
  id,
  name,
  sci,
  cat,
  endemic = false,
  iucn = 'LC',
  habitat,
  diet,
  size,
  life,
  pop,
  threats,
  facts
}) {
  return {
    id,
    name: tr3(...name),
    scientificName: sci,
    category: cat,
    endemic,
    iucn,
    image: '',
    habitat: tr3(...habitat),
    diet: tr3(...diet),
    sizeWeight: tr3(...size),
    lifespan: tr3(...life),
    population: tr3(...pop),
    threats: tr3(...threats),
    facts: facts.map((f) => tr3(...f))
  };
}

export function mkHotspot(id, type, pos, name, sub, desc) {
  return {
    id,
    type,
    position: [pos[0], 0, pos[1]],
    name: tr3(...name),
    subtitle: tr3(...sub),
    description: tr3(...desc)
  };
}

export function mkQuiz(q, optsUz, optsEn, optsRu, correctIndex, exp) {
  return {
    question: tr3(...q),
    options: { uz: optsUz, en: optsEn, ru: optsRu },
    correctIndex,
    explanation: tr3(...exp)
  };
}

export function mkIsland({
  id,
  ocean,
  biome,
  origin,
  lat,
  lng,
  area,
  elev,
  pop,
  endemic,
  seed,
  hasVolcano = false,
  hasSnow = false,
  hasLagoon = false,
  hasBaobab = false,
  name,
  country,
  climate,
  shortDesc,
  overview,
  facts,
  relief,
  climateDetail,
  hydrology,
  threats,
  conservation,
  hotspots,
  species,
  quiz
}) {
  const nObj = tr3(...name);
  return {
    id,
    ocean,
    biome,
    origin,
    coordinates: { lat, lng },
    areaKm2: area,
    elevationM: elev,
    population: pop,
    endemicPercent: endemic,
    videoUrl: '',
    coverImage: '',
    gallery: [
      { id: `${id}-g1`, theme: biome, caption: nObj },
      { id: `${id}-g2`, theme: hasVolcano ? 'volcano' : hasSnow ? 'glacier' : hasLagoon ? 'lagoon' : 'coast', caption: tr3(`${name[0]} qirg‘oqlari`, `${name[1]} coastline`, `Побережье: ${name[2]}`) },
      { id: `${id}-g3`, theme: species[0]?.category || 'plant', caption: species[0]?.name || nObj },
      { id: `${id}-g4`, theme: species[1]?.category || biome, caption: species[1]?.name || nObj }
    ],
    terrain: {
      seed,
      elevation: Math.min(5.2, Math.max(2.3, elev / 850 + 1.8)),
      size: Math.min(10.8, Math.max(7.8, Math.log10(Math.max(area, 10)) * 1.45 + 3.8)),
      coastRoughness: 0.32 + ((seed % 7) * 0.04),
      hasVolcano,
      hasSnow,
      hasLagoon,
      hasBaobab
    },
    name: nObj,
    country: tr3(...country),
    climate: tr3(...climate),
    shortDesc: tr3(...shortDesc),
    overview: tr3(...overview),
    facts: facts.map((f) => tr3(...f)),
    geography: {
      relief: tr3(...relief),
      climateDetail: tr3(...climateDetail),
      hydrology: tr3(...hydrology)
    },
    ecology: {
      threats: tr3(...threats),
      conservation: tr3(...conservation)
    },
    hotspots,
    species,
    quiz
  };
}
