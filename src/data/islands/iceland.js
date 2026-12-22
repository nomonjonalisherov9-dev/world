export const iceland = {
  id: 'iceland',
  ocean: 'atlantic',
  biome: 'volcanic',
  origin: 'volcanic',
  coordinates: { lat: 64.96, lng: -19.02 },
  areaKm2: 103000,
  elevationM: 2110,
  population: '390,000',
  endemicPercent: 12,
  videoUrl: '',
  coverImage: '',
  gallery: [
    { id: 'is-1', theme: 'volcano', caption: { uz: 'Fagradalsfyadl vulqon lavalari', en: 'Fagradalsfjall volcanic fissure', ru: 'Вулканические поля Фаградальсфьядля' } },
    { id: 'is-2', theme: 'glacier', caption: { uz: 'Vatnayokyudl muzligi va lagunasi', en: 'Vatnajökull glacier lagoon', ru: 'Ледник Ватнайёкюдль и лагуна' } },
    { id: 'is-3', theme: 'geyser', caption: { uz: 'Strokkyur geotermal geyzeri', en: 'Strokkur geothermal geyser', ru: 'Геотермальный гейзер Строккюр' } },
    { id: 'is-4', theme: 'cliffs', caption: { uz: 'Reynisfyara qora bazalt qoyalari', en: 'Reynisfjara basalt sea stacks', ru: 'Базальтовые скалы Рейнисфьяра' } }
  ],
  terrain: {
    seed: 214,
    elevation: 4.8,
    size: 9.6,
    coastRoughness: 0.52,
    hasVolcano: true,
    hasSnow: true,
    hasLagoon: false,
    hasBaobab: false
  },
  name: { uz: 'Islandiya', en: 'Iceland', ru: 'Исландия' },
  country: { uz: 'Islandiya Respublikasi', en: 'Republic of Iceland', ru: 'Республика Исландия' },
  climate: { uz: 'Subarktik okeanik, Golfstrim bilan yumshatilgan', en: 'Subarctic oceanic moderated by Gulf Stream', ru: 'Субарктический океанический, смягчённый Гольфстримом' },
  shortDesc: {
    uz: '“Olov va muz o‘lkasi” — Shimoliy Amerika hamda Yevrosiyo tektonik plitalari tutashgan joyda ko‘tarilgan faol vulqonli orol.',
    en: 'The “Land of Fire and Ice”, straddling the Mid-Atlantic Ridge where North American and Eurasian tectonic plates drift apart.',
    ru: '«Страна льда и огня» на стыке Северо-Американской и Евразийской тектонических плит с действующими вулканами и ледниками.'
  },
  overview: {
    uz: 'Islandiya — O‘rta Atlantika tizmasining suv ustiga chiqqan eng yirik qismi bo‘lib, har yili tektonik plitalar taxminan 2 santimetrga bir-biridan uzoqlashadi. Orol hududining 11 foizini ulkan muzliklar, qolgan qismini esa qora bazalt lavalari, geotermal geyzerlar, sharsharalar va ko‘k-yashil tundra egallaydi.',
    en: 'Iceland is the largest exposed section of the Mid-Atlantic Ridge, widening by about 2 cm every year as tectonic plates diverge. Roughly 11% of the island is covered by glaciers resting atop active volcanic systems, geothermal springs, and basalt canyons.',
    ru: 'Исландия — крупнейший надводный участок Срединно-Атлантического хребта, где плиты расходятся примерно на 2 см в год. Около 11% территории покрыто ледниками, соседствующими с вулканами, гейзерами и базальтовыми фьордами.'
  },
  facts: [
    {
      uz: 'Islandiya elektr energiyasining qariyb 100 foizini gidroelektr va geotermal manbalardan oladi.',
      en: 'Nearly 100% of Iceland’s electricity comes from renewable geothermal and hydroelectric power.',
      ru: 'Почти 100% электроэнергии Исландии вырабатывается на геотермальных и гидроэлектростанциях.'
    },
    {
      uz: 'Vatnayokyudl — Yevropadagi hajmi bo‘yicha eng katta muzlik bo‘lib, ostida bir nechta faol vulqon bor.',
      en: 'Vatnajökull is Europe’s largest glacier by volume and conceals several active subglacial volcanoes.',
      ru: 'Ватнайёкюдль — крупнейший по объёму ледник Европы, под которым скрыты действующие вулканы.'
    },
    {
      uz: '“Geyzer” so‘zi aynan Islandiyadagi Geysir issiq bulog‘i nomidan kelib chiqqan.',
      en: 'The English word “geyser” originates from Iceland’s Great Geysir hot spring.',
      ru: 'Слово «гейзер» произошло от названия исландского источника Гейсир.'
    },
    {
      uz: 'Qutb tulkisi — inson kelishidan oldin Islandiyada yashagan yagona quruqlik sutemizuvchisi.',
      en: 'The Arctic fox is the only native terrestrial mammal present before human settlement.',
      ru: 'Песец — единственное наземное млекопитающее, обитавшее на острове до прихода людей.'
    },
    {
      uz: 'Orol hududida 30 dan ortiq faol vulqon tizimi va 10 000 ga yaqin sharshara mavjud.',
      en: 'Iceland hosts over 30 active volcanic systems and roughly 10,000 waterfalls.',
      ru: 'На острове насчитывается более 30 активных вулканических систем и около 10 000 водопадов.'
    }
  ],
  geography: {
    relief: {
      uz: 'Markaziy tog‘liklar odam yashamaydigan lava cho‘llari va muzliklardan iborat. Eng baland nuqta — Xvannadalsxnyukur (2 110 m). Qirg‘oqlar chuqur fyordlar va qora qumli plyajlar bilan kesilgan.',
      en: 'Uninhabited volcanic highlands and ice caps dominate the interior, peaking at Hvannadalshnúkur (2,110 m), while deep fjords and black-sand plains rim the coast.',
      ru: 'Центральное нагорье занято лавовыми пустынями и ледниками с вершиной Хваннадальсхнукюр (2 110 м), а побережье изрезано глубокими фьордами.'
    },
    climateDetail: {
      uz: 'Arktika doirasiga yaqin bo‘lishiga qaramay, Shimoliy Atlantika iliq oqimi qishni ancha yumshatadi. Qishda qutb yog‘dusi (Aurora Borealis), yozda esa “oq tunlar” kuzatiladi.',
      en: 'Despite sitting just south of the Arctic Circle, the North Atlantic Drift keeps winters surprisingly mild. Winter brings the Aurora Borealis; summer brings midnight sun.',
      ru: 'Несмотря на близость к Полярному кругу, тёплое Северо-Атлантическое течение смягчает зимы. Зимой здесь сияет северное сияние, а летом царят белые ночи.'
    },
    hydrology: {
      uz: 'Tyoursau va Yokyulsau-au-Fyo‘llum kabi muzlik daryolari qudratli Dettifoss va Gullfoss sharsharalarini hosil qiladi.',
      en: 'Glacial rivers such as Þjórsá and Jökulsá á Fjöllum feed Europe’s most powerful waterfalls, including Dettifoss and Gullfoss.',
      ru: 'Ледниковые реки Тьоурсау и Йёкюльсау-ау-Фьёдлюм образуют мощнейшие водопады Деттифосс и Гюдльфосс.'
    }
  },
  ecology: {
    threats: {
      uz: 'Global isish tufayli Islandiya muzliklari tez erimoqda (Okjökull muzligi 2014-yilda rasman yo‘qoldi), dengiz harorati oshishi esa tupiklarning ozuqa bazasiga ta’sir qilmoqda.',
      en: 'Rapid glacial retreat due to warming climates (Okjökull lost glacier status in 2014) and shifting ocean temperatures threaten puffin sand-eel stocks.',
      ru: 'Быстрое таяние ледников (ледник Ок исчез в 2014 году) и потепление океана угрожают кормовой базе тупиков.'
    },
    conservation: {
      uz: 'Vatnayokyudl va Tingvellir milliy bog‘lari qat’iy muhofaza qilinadi; keng ko‘lamli o‘rmon tiklash va tuproq eroziyasiga qarshi dasturlar ishlamoqda.',
      en: 'Vatnajökull and Þingvellir National Parks protect fragile volcanic moss and glaciers, paired with nationwide reforestation initiatives.',
      ru: 'Национальные парки Ватнайёкюдль и Тингведлир охраняют вулканические ландшафты, а государство активно восстанавливает берёзовые леса.'
    }
  },
  hotspots: [
    {
      id: 'is-hs-1',
      type: 'geography',
      position: [0.2, 0, -0.3],
      name: { uz: 'Faol vulqon krateri', en: 'Central Volcanic Caldera', ru: 'Действующая кальдера' },
      subtitle: {
        uz: 'O‘rta Atlantika yorig‘i bo‘ylab magma ko‘tarilib turuvchi faol vulqon markazi.',
        en: 'Active volcanic caldera fed directly by magma along the Mid-Atlantic Ridge.',
        ru: 'Активная вулканическая кальдера на разломе Срединно-Атлантического хребта.'
      },
      description: {
        uz: 'Islandiyada har 4–5 yilda o‘rtacha bitta vulqon otilishi sodir bo‘lib, yangi qora bazalt relyefini shakllantiradi.',
        en: 'Eruptions occur every few years on average, continuously reshaping Iceland’s basalt topography.',
        ru: 'Извержения происходят в среднем каждые 4–5 лет, постоянно обновляя базальтовый рельеф.'
      }
    },
    {
      id: 'is-hs-2',
      type: 'geography',
      position: [2.3, 0, 1.4],
      name: { uz: 'Vatnayokyudl muzligi', en: 'Vatnajökull Ice Cap', ru: 'Ледник Ватнайёкюдль' },
      subtitle: {
        uz: '8 100 km² maydonli ulkan muz qalqoni va aysbergli Yokyulsarlon lagunasi.',
        en: 'An 8,100 km² ice cap feeding the iceberg-filled Jökulsárlón glacial lagoon.',
        ru: 'Гигантский ледяной щит площадью 8 100 км² и ледниковая лагуна Йёкюльсаурлоун.'
      },
      description: {
        uz: 'Muz qalinligi ayrim joylarda 1 000 metrga yetadi va ostidagi geotermal issiqlik muz g‘orlarini hosil qiladi.',
        en: 'Ice thickness reaches nearly 1,000 meters, with geothermal meltwater sculpting vivid blue ice caves.',
        ru: 'Толщина льда достигает 1 000 м, а талые воды вырезают в нём голубые ледяные пещеры.'
      }
    },
    {
      id: 'is-hs-3',
      type: 'geography',
      position: [-2.4, 0, 1.2],
      name: { uz: 'Geotermal geyzerlar vodiysi', en: 'Haukadalur Geothermal Valley', ru: 'Долина гейзеров Хёйкадалюр' },
      subtitle: {
        uz: 'Har 6–10 daqiqada 20–30 metr balandlikka qaynoq suv otuvchi Strokkyur geyzeri.',
        en: 'Home to Strokkur, erupting boiling water 20–30 meters skyward every few minutes.',
        ru: 'Знаменита гейзером Строккюр, выбрасывающим столб кипятка на 20–30 метров.'
      },
      description: {
        uz: 'Yer ostidagi vulqon jinslari sizot suvlarini qizdirib, bug‘ bosimi ostida sirtga otib chiqaradi.',
        en: 'Superheated volcanic bedrock boils groundwater under pressure, driving rhythmic geothermal eruptions.',
        ru: 'Раскалённые вулканические породы нагревают подземные воды, создавая регулярные выбросы пара.'
      }
    },
    {
      id: 'is-hs-4',
      type: 'biology',
      position: [-2.7, 0, -1.7],
      name: { uz: 'Latrab’yarg tupik qoyalari', en: 'Látrabjarg Puffin Cliffs', ru: 'Скалы Лаутрабьярг' },
      subtitle: {
        uz: 'Dunyodagi Atlantika tupiklari populyatsiyasining 60% i Islandiyada uya quradi.',
        en: 'Sheer sea cliffs hosting one of the world’s largest Atlantic puffin colonies.',
        ru: 'Отвесные скалы, где гнездится до 60% мировой популяции атлантических тупиков.'
      },
      description: {
        uz: '14 kilometrga cho‘zilgan tik qoyalar yoz oylarida millionlab dengiz qushlari uchun xavfsiz boshpana bo‘ladi.',
        en: 'Stretching 14 km along the Westfjords, these cliffs shelter millions of nesting seabirds every summer.',
        ru: 'Эти 14-километровые утёсы Западных фьордов летом служат домом миллионам морских птиц.'
      }
    },
    {
      id: 'is-hs-5',
      type: 'biology',
      position: [1.5, 0, -2.6],
      name: { uz: 'Xusavik kitlar ko‘rfazi', en: 'Húsavík Whale Bay', ru: 'Китовая бухта Хусавик' },
      subtitle: {
        uz: 'Oziq-ovqatga boy sovuq suvlar bukri kitlarning sevimli yozgi maskani.',
        en: 'Nutrient-rich northern waters attracting migrating humpback whales.',
        ru: 'Богатые планктоном северные воды, куда летом приплывают горбатые киты.'
      },
      description: {
        uz: 'Shimoliy ko‘rfazda kril va mayda baliqlar ko‘pligi tufayli may–sentabr oylarida bukri kitlar tez-tez uchraydi.',
        en: 'Abundant krill and capelin draw humpback whales close to shore from May through September.',
        ru: 'Обилие криля и мойвы привлекает горбатых китов близко к берегу с мая по сентябрь.'
      }
    }
  ],
  species: [
    {
      id: 'atlantic-puffin',
      name: { uz: 'Atlantika tupigi', en: 'Atlantic Puffin', ru: 'Атлантический тупик' },
      scientificName: 'Fratercula arctica',
      category: 'bird',
      endemic: false,
      iucn: 'VU',
      image: '',
      habitat: { uz: 'Islandiyaning tik dengiz qoyalari va ochiq Shimoliy Atlantika', en: 'Icelandic sea cliffs and open North Atlantic waters', ru: 'Прибрежные скалы Исландии и воды Северной Атлантики' },
      diet: { uz: 'Qum ilonbaliqlari, seld va mayda dengiz baliqlari', en: 'Sand eels, herring, and small marine fish', ru: 'Песчанка, сельдь и мелкая морская рыба' },
      sizeWeight: { uz: 'Bo‘yi 28–30 sm · 380–500 g', en: 'Height 28–30 cm · 380–500 g', ru: 'Рост 28–30 см · 380–500 г' },
      lifespan: { uz: '20–25 yil', en: '20–25 years', ru: '20–25 лет' },
      population: { uz: 'Islandiyada 8–10 million juft, ammo so‘nggi yillarda kamaymoqda', en: '8–10 million birds in Iceland, declining trend', ru: '8–10 млн птиц в Исландии, численность снижается' },
      threats: { uz: 'Okean isishi tufayli ozuqa baliqlarining kamayishi', en: 'Ocean warming reducing forage fish availability', ru: 'Потепление океана и сокращение кормовой рыбы' },
      facts: [
        { uz: 'Qanotlarini daqiqasiga 400 martagacha qoqib, suv ostida 60 metrgacha sho‘ng‘iydi.', en: 'Flaps wings up to 400 times per minute and dives 60 meters underwater.', ru: 'Делает до 400 взмахов крыльями в минуту и ныряет на глубину до 60 м.' },
        { uz: 'Yorqin rangli tumshug‘i qishda xiralashib, bahorda yana tovlanadi.', en: 'Its bright beak plates shed in winter and regrow vibrantly each spring.', ru: 'Яркий клюв тускнеет зимой и вновь окрашивается весной.' },
        { uz: 'Bir parvozda tumshug‘ida o‘ndan ortiq mayda baliqni ushlab tura oladi.', en: 'Serrated spines inside its beak hold a dozen fish at once.', ru: 'Зазубрины в клюве позволяют удерживать более десятка рыб одновременно.' }
      ]
    },
    {
      id: 'arctic-fox',
      name: { uz: 'Qutb tulkisi', en: 'Arctic Fox', ru: 'Песец' },
      scientificName: 'Vulpes lagopus',
      category: 'mammal',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Tundra, fyord qirg‘oqlari va Xornstrandir qo‘riqxonasi', en: 'Tundra, coastal fjords, and Hornstrandir Nature Reserve', ru: 'Тундра, берега фьордов и заповедник Хорнстрандир' },
      diet: { uz: 'Dengiz qushlari, tuxumlar, qirg‘oq umurtqasizlari va mevalar', en: 'Seabirds, eggs, coastal invertebrates, and berries', ru: 'Морские птицы, яйца, прибрежные беспозвоночные и ягоды' },
      sizeWeight: { uz: 'Uzunligi 50–65 sm · 3–5 kg', en: 'Length 50–65 cm · 3–5 kg', ru: 'Длина 50–65 см · 3–5 кг' },
      lifespan: { uz: '4–6 yil (tabiatda)', en: '4–6 years in the wild', ru: '4–6 лет в природе' },
      population: { uz: 'Islandiyada taxminan 8 000–10 000 dona', en: 'Roughly 8,000–10,000 in Iceland', ru: 'Около 8 000–10 000 особей в Исландии' },
      threats: { uz: 'Iqlim o‘zgarishi va ayrim hududlarda ovlanishi', en: 'Climate shifts and localized culling', ru: 'Изменение климата и локальная охота' },
      facts: [
        { uz: 'Muz davri oxirida muzlagan dengiz ustidan yurib Islandiyaga yetib kelgan.', en: 'Walked to Iceland across sea ice at the end of the last Ice Age.', ru: 'Пришёл в Исландию по морскому льду в конце ледникового периода.' },
        { uz: 'Qalin mo‘ynasi −50 °C sovuqqa ham bardosh beradi.', en: 'Dense insulating fur protects it down to −50 °C.', ru: 'Густой мех позволяет переносить морозы до −50 °C.' },
        { uz: 'Islandiyada ko‘pincha qishda ham to‘q ko‘k-kulrang (“blue morph”) mo‘ynali turi uchraydi.', en: 'Iceland has a high proportion of dark blue-grey morphs suited to rocky coasts.', ru: 'В Исландии часто встречаются голубые песцы, сливающиеся с базальтом.' }
      ]
    },
    {
      id: 'humpback-whale',
      name: { uz: 'Bukri kit', en: 'Humpback Whale', ru: 'Горбатый кит' },
      scientificName: 'Megaptera novaeangliae',
      category: 'marine',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Islandiya atrofidagi sovuq Shimoliy Atlantika ko‘rfazlari', en: 'Cold North Atlantic bays surrounding Iceland', ru: 'Холодные заливы Северной Атлантики вокруг Исландии' },
      diet: { uz: 'Kril, moyva va seld baliqlari', en: 'Krill, capelin, and herring', ru: 'Криль, мойва и сельдь' },
      sizeWeight: { uz: 'Uzunligi 13–16 m · 25–36 tonna', en: 'Length 13–16 m · 25–36 metric tons', ru: 'Длина 13–16 м · 25–36 тонн' },
      lifespan: { uz: '45–50 yil', en: '45–50 years', ru: '45–50 лет' },
      population: { uz: 'Tiklanmoqda, global miqyosda 80 000 dan ortiq', en: 'Recovering, over 80,000 globally', ru: 'Восстанавливается, более 80 000 в мире' },
      threats: { uz: 'Kema to‘qnashuvlari, baliq to‘rlari va dengiz shovqini', en: 'Vessel strikes, fishing gear entanglement, and ocean noise', ru: 'Столкновения с судами, сети и шумовое загрязнение' },
      facts: [
        { uz: 'Havo pufakchalari to‘ri (“bubble-net feeding”) hosil qilib baliq to‘dalarini tutadi.', en: 'Uses cooperative bubble-net feeding spirals to corral fish schools.', ru: 'Охотится, создавая спиральную «пузырьковую сеть» вокруг косяков рыб.' },
        { uz: 'Erkaklari 20 daqiqagacha davom etadigan murakkab qo‘shiqlar kuylaydi.', en: 'Males sing complex songs lasting up to 20 minutes that travel miles underwater.', ru: 'Самцы исполняют сложные песни длительностью до 20 минут.' },
        { uz: 'Har bir kitning dum suzgichidagi naqsh barmoq izi kabi noyobdir.', en: 'The underside pattern of every tail fluke is as unique as a fingerprint.', ru: 'Рисунок на нижней стороне хвостового плавника уникален, как отпечаток пальца.' }
      ]
    },
    {
      id: 'icelandic-horse',
      name: { uz: 'Islandiya oti', en: 'Icelandic Horse', ru: 'Исландская лошадь' },
      scientificName: 'Equus ferus caballus',
      category: 'mammal',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Islandiyaning yashil yaylovlari va vodiylari', en: 'Green pastures and volcanic valleys of Iceland', ru: 'Зелёные пастбища и долины Исландии' },
      diet: { uz: 'O‘tloq o‘simliklari va pichan', en: 'Grasses, tundra herbs, and hay', ru: 'Луговые травы и сено' },
      sizeWeight: { uz: 'Bo‘yi 132–142 sm · 330–380 kg', en: 'Height 132–142 cm · 330–380 kg', ru: 'Рост в холке 132–142 см · 330–380 кг' },
      lifespan: { uz: '25–30 yil', en: '25–30 years', ru: '25–30 лет' },
      population: { uz: 'Islandiyada 80 000 dan ortiq sof zotli ot', en: 'Over 80,000 purebred horses in Iceland', ru: 'Более 80 000 чистокровных лошадей в Исландии' },
      threats: { uz: 'Chetdan kasallik kirish xavfi (import qat’iy taqiqlangan)', en: 'Biosecurity risks; importing horses is strictly forbidden by law', ru: 'Угроза завозных болезней (ввоз лошадей запрещён законом)' },
      facts: [
        { uz: 'IX–X asrlarda vikinglar olib kelganidan beri 1 000 yil davomida zoti toza saqlangan.', en: 'Bred in complete genetic isolation for over 1,000 years since Viking settlement.', ru: 'Порода сохраняется в полной изоляции более 1 000 лет со времён викингов.' },
        { uz: 'Boshqa otlarda bo‘lmagan “tölt” deb ataluvchi o‘ta ravon yurish usuliga ega.', en: 'Famous for its uniquely smooth four-beat lateral gait called the “tölt”.', ru: 'Обладает редким плавным аллюром «тёльт».' },
        { uz: 'Islandiyadan chetga chiqarilgan ot hech qachon orolga qayta olib kirilmaydi.', en: 'An Icelandic horse exported abroad is never permitted to return.', ru: 'Вывезенная за границу лошадь никогда не может вернуться на остров.' }
      ]
    },
    {
      id: 'iceland-moss',
      name: { uz: 'Islandiya moxi', en: 'Iceland Moss', ru: 'Исландский мох' },
      scientificName: 'Cetraria islandica',
      category: 'plant',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Lava maydonlari va subarktik tundra tuproqlari', en: 'Volcanic lava fields and subarctic tundra heaths', ru: 'Лавовые поля и субарктическая тундра' },
      diet: { uz: 'Lishaynik simbiozi: zamburug‘ va suvo‘t fotosintezi', en: 'Lichen symbiosis between fungus and photosynthetic algae', ru: 'Симбиоз гриба и фотосинтезирующих водорослей (лишайник)' },
      sizeWeight: { uz: 'Balandligi 4–10 sm', en: 'Height 4–10 cm', ru: 'Высота 4–10 см' },
      lifespan: { uz: 'O‘nlab yillar davomida sekin o‘sadi', en: 'Slow-growing over decades', ru: 'Медленно растёт десятилетиями' },
      population: { uz: 'Keng tarqalgan, ammo bosib ketishga o‘ta sezgir', en: 'Widespread yet highly fragile to trampling', ru: 'Широко распространён, но крайне уязвим к вытаптыванию' },
      threats: { uz: 'Nazoratsiz turizm (yo‘ldan chiqib yurish) va qurg‘oqchilik', en: 'Off-trail foot traffic and soil disturbance', ru: 'Вытаптывание туристами вне троп' },
      facts: [
        { uz: 'Aslida mox emas, balki zamburug‘ va suvo‘t birikmasidan iborat lishaynikdir.', en: 'Not a true moss, but a fruticose lichen thriving on nutrient-poor lava.', ru: 'Является не мхом, а кустистым лишайником.' },
        { uz: 'Zararlangan lava moxining qayta tiklanishi 50 yilgacha vaqt oladi.', en: 'Damaged Icelandic moss carpets can take up to 50 years to regenerate.', ru: 'Повреждённый ковёр восстанавливается до 50 лет.' },
        { uz: 'Tarixda Islandiyada choy va shifobaxsh damlamalar tayyorlashda keng ishlatilgan.', en: 'Traditionally brewed in Iceland as a soothing herbal tea and winter food.', ru: 'Традиционно используется в Исландии в фитотерапии и кулинарии.' }
      ]
    }
  ],
  quiz: [
    {
      question: { uz: 'Islandiya qaysi ikki tektonik plita tutashgan joyda joylashgan?', en: 'Which two tectonic plates diverge across Iceland?', ru: 'На стыке каких двух тектонических плит расположена Исландия?' },
      options: { uz: ['Tinch okeani va Afrika', 'Shimoliy Amerika va Yevrosiyo', 'Hindiston va Avstraliya', 'Antarktida va Nazka'], en: ['Pacific & African', 'North American & Eurasian', 'Indian & Australian', 'Antarctic & Nazca'], ru: ['Тихоокеанской и Африканской', 'Северо-Американской и Евразийской', 'Индийской и Австралийской', 'Антарктической и Наска'] },
      correctIndex: 1,
      explanation: { uz: 'Islandiya O‘rta Atlantika tizmasida Shimoliy Amerika va Yevrosiyo plitalari chegarasida joylashgan.', en: 'Iceland sits directly atop the boundary of the North American and Eurasian plates.', ru: 'Исландия лежит на границе Северо-Американской и Евразийской плит.' }
    },
    {
      question: { uz: 'Inson kelishidan oldin Islandiyada yashagan yagona quruqlik sutemizuvchisi qaysi?', en: 'Which terrestrial mammal was native to Iceland before humans arrived?', ru: 'Какое наземное млекопитающее обитало в Исландии до человека?' },
      options: { uz: ['Oq ayiq', 'Qutb tulkisi', 'Islandiya oti', 'Shimoliy bug‘u'], en: ['Polar bear', 'Arctic fox', 'Icelandic horse', 'Reindeer'], ru: ['Белый медведь', 'Песец', 'Исландская лошадь', 'Северный олень'] },
      correctIndex: 1,
      explanation: { uz: 'Qutb tulkisi oxirgi muz davrida muzlagan dengiz orqali Islandiyaga o‘tib kelgan.', en: 'The Arctic fox crossed sea ice at the end of the last Ice Age.', ru: 'Песец перешёл на остров по морскому льду в конце ледникового периода.' }
    },
    {
      question: { uz: 'Yevropadagi hajmi bo‘yicha eng katta muzlik qanday nomlanadi?', en: 'What is Europe’s largest glacier by volume?', ru: 'Как называется крупнейший по объёму ледник Европы?' },
      options: { uz: ['Vatnayokyudl', 'Okjökull', 'Aletsch', 'Jostedalsbreen'], en: ['Vatnajökull', 'Okjökull', 'Aletsch', 'Jostedalsbreen'], ru: ['Ватнайёкюдль', 'Окйёкюдль', 'Алеч', 'Юстедальсбреен'] },
      correctIndex: 0,
      explanation: { uz: 'Vatnayokyudl 8 100 km² maydonni egallaydi va Yevropadagi eng ulkan muzlikdir.', en: 'Vatnajökull spans roughly 8,100 km² in southeastern Iceland.', ru: 'Ватнайёкюдль занимает около 8 100 км² на юго-востоке Исландии.' }
    },
    {
      question: { uz: 'Islandiya oti qaysi noyob yurish usuli bilan mashhur?', en: 'What unique smooth gait is the Icelandic horse famous for?', ru: 'Каким уникальным аллюром знаменита исландская лошадь?' },
      options: { uz: ['Galop', 'Tölt', 'Ris', 'Sakrama'], en: ['Gallop', 'Tölt', 'Canter', 'Piaffe'], ru: ['Галоп', 'Тёльт', 'Рысь', 'Пассаж'] },
      correctIndex: 1,
      explanation: { uz: '“Tölt” — to‘rt taktli o‘ta ravon yurish bo‘lib, chavandoz deyarli tebranmaydi.', en: 'The tölt is a smooth four-beat gait with minimal vertical bounce.', ru: 'Тёльт — исключительно плавный четырёхтактный аллюр.' }
    },
    {
      question: { uz: 'Islandiya elektr energiyasining asosiy manbalari nimalar?', en: 'What generates nearly 100% of Iceland’s electricity?', ru: 'За счёт чего вырабатывается почти 100% электроэнергии Исландии?' },
      options: { uz: ['Ko‘mir va gaz', 'Geotermal va gidroelektr', 'Atom stansiyalari', 'Faqat quyosh panellari'], en: ['Coal and gas', 'Geothermal and hydro', 'Nuclear power', 'Solar panels only'], ru: ['Уголь и газ', 'Геотермальная и гидроэнергия', 'АЭС', 'Только солнечные панели'] },
      correctIndex: 1,
      explanation: { uz: 'Vulqon issiqligi (geotermal) va muzlik daryolari (gidro) Islandiyani toza energiya bilan ta’minlaydi.', en: 'Geothermal reservoirs and glacial rivers provide nearly all electricity.', ru: 'Геотермальные источники и ледниковые реки обеспечивают почти всю генерацию.' }
    }
  ]
};
