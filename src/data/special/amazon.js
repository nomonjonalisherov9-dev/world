export const amazon = {
  id: 'amazon',
  kind: 'special',
  specialType: 'basin',
  biome: 'tropical',
  ocean: 'atlantic',
  coordinates: { lat: -3.46, lng: -62.21 },
  areaKm2: 7000000,
  areaLabel: { uz: '~7 mln km² havza (~5,5 mln km² o‘rmon)', en: '~7M km² basin (~5.5M km² rainforest)', ru: '~7 млн км² бассейн (~5,5 млн км² лес)' },
  riverLengthLabel: { uz: '~6 400–7 000 km · chuchuk suvning ~20%', en: '~6,400–7,000 km · ~20% of river discharge', ru: '~6 400–7 000 км · ~20% речного стока' },
  marajoAreaKm2: 40100,
  videoUrl: '',
  coverImage: '',
  gallery: [
    { id: 'am-1', theme: 'rainforest', caption: { uz: 'Amazonka ko‘p qavatli tropik yomg‘ir o‘rmoni', en: 'Multi-layered Amazon tropical canopy', ru: 'Многоярусный тропический лес Амазонии' } },
    { id: 'am-2', theme: 'coast', caption: { uz: 'Manausda Rio-Negro va Solimoens suvlarining uchrashuvi', en: 'Meeting of Waters at Manaus (Rio Negro & Solimões)', ru: 'Слияние вод Риу-Негру и Солимойнс у Манауса' } },
    { id: 'am-3', theme: 'plant', caption: { uz: 'Viktoriya regiya ulkan nilufari', en: 'Giant Victoria amazonica water lilies', ru: 'Гигантская кувшинка Виктория амазонская' } },
    { id: 'am-4', theme: 'tropical', caption: { uz: 'Mavsumiy suv bosuvchi Varzea o‘rmoni', en: 'Seasonally flooded Várzea rainforest', ru: 'Сезонно затапливаемый лес варзеа' } }
  ],
  name: { uz: 'Amazonka (Amazoniya)', en: 'Amazon Basin', ru: 'Амазонка (Амазония)' },
  regionLabel: { uz: 'Janubiy Amerika (9 davlat) · Daryo havzasi va o‘rmon', en: 'South America (9 countries) · River Basin & Rainforest', ru: 'Южная Америка (9 стран) · Речной бассейн и лес' },
  countriesLabel: {
    uz: 'Braziliya, Peru, Kolumbiya, Venesuela, Ekvador, Boliviya, Gayana, Surinam, Fransiya Gvianasi',
    en: 'Brazil, Peru, Colombia, Venezuela, Ecuador, Bolivia, Guyana, Suriname, French Guiana',
    ru: 'Бразилия, Перу, Колумбия, Венесуэла, Эквадор, Боливия, Гайана, Суринам, Французская Гвиана'
  },
  climateLabel: { uz: 'Nam ekvatorial (2 000–3 000+ mm/yil)', en: 'Humid equatorial (2,000–3,000+ mm/yr)', ru: 'Влажный экваториальный (2 000–3 000+ мм/год)' },
  shortDesc: {
    uz: 'Sayyoramizdagi eng yirik tropik o‘rmon va eng sersuv daryo havzasi — 9 ta davlatni qamrab olib, quruqlikdagi turlarning qariyb 10 foiziga boshpana beradi.',
    en: 'Earth’s largest tropical rainforest and highest-discharge river basin, spanning 9 nations and sheltering ~10% of all known land species.',
    ru: 'Крупнейший тропический лес и самая полноводная речная система Земли, охватывающая 9 стран и ~10% всех наземных видов.'
  },
  geography: {
    journey: {
      uz: 'Amazonka Peru And tog‘laridan boshlanib, taxminan 6 400–7 000 km masofani bosib o‘tadi va Atlantika okeaniga quyiladi. U okeanga tushadigan dunyodagi barcha daryo chuchuk suvining qariyb 20 foizini yetkazib beradi. Quyilish joyida Shveysariya maydoniga teng ulkan Marajo oroli (~40 100 km²) joylashgan.',
      en: 'Originating in the Peruvian Andes, the Amazon travels roughly 6,400–7,000 km to the Atlantic Ocean, supplying ~20% of Earth’s riverine freshwater. At its mouth sits Marajó Island (~40,100 km²), the world’s largest fluvial-marine island.',
      ru: 'Беря начало в Перуанских Андах, Амазонка проходит 6 400–7 000 км до Атлантики и даёт ~20% мирового речного стока. В её устье расположен остров Маражо (~40 100 км²).'
    },
    meetingOfWaters: {
      uz: 'Manaus shahri yaqinida to‘q qora-qahvarang Rio-Negro va loyqa-sarg‘ish Solimoens daryolari uchrashadi. Harorat (28 °C vs 22 °C), oqim tezligi va cho‘kindi zichligi turlicha bo‘lgani uchun ikki daryo 6 kilometrdan ortiq masofada aralashmasdan yonma-yon oqadi.',
      en: 'Near Manaus, dark tea-colored Rio Negro meets sediment-rich sandy Solimões. Differences in temperature, speed, and density keep the two rivers flowing side by side without mixing for over 6 kilometers.',
      ru: 'У Манауса тёмная Риу-Негру сливается с мутно-жёлтой Солимойнс. Из-за разницы температур, скорости и плотности воды текут рядом, не смешиваясь более 6 км.'
    },
    floodAndFlyingRivers: {
      uz: 'Yomg‘ir mavsumida daryo sathi 10–15 metrga ko‘tarilib, qirg‘oq bo‘yidagi “varzea” o‘rmonlarini suv bosadi — baliqlar daraxt tanalari orasida suzib meva yeydi. Daraxtlar bug‘latgan milliardlab tonna namlik esa atmosferada “uchuvchi daryolar” hosil qilib, Janubiy Amerikaga yomg‘ir olib keladi.',
      en: 'Seasonal rains raise river levels by 10–15 meters, flooding Várzea forests where fish swim among tree trunks. Meanwhile, canopy transpiration pumps billions of tons of vapor into airborne “flying rivers” that water South America.',
      ru: 'В сезон дождей уровень воды поднимается на 10–15 м, затапливая леса варзеа. Испарение кронами формирует в атмосфере «летучие реки», питающие осадками весь континент.'
    }
  },
  forestLayers: [
    {
      id: 'emergent',
      height: '45–60 m',
      sunlight: '100%',
      name: { uz: '1. Eng yuqori qatlam (Emergent)', en: '1. Emergent Layer', ru: '1. Верхний ярус (Эмерджентный)' },
      desc: {
        uz: 'Asosiy soyabondan balandga ko‘tarilib turuvchi ulkan kapok (Ceiba) va braziliya yong‘og‘i daraxtlari. Kuchli quyosh, shamol va yomg‘irga bardoshli.',
        en: 'Towering kapok (Ceiba) and Brazil nut giants rising above the main roof, enduring direct sun and high winds.',
        ru: 'Гигантские деревья капок и бразильский орех, возвышающиеся над пологом под прямым солнцем и ветрами.'
      },
      wildlife: { uz: 'Garpiya burguti, qizil ara to‘tisi, morf kapalaklari', en: 'Harpy eagle, scarlet macaw, blue morpho butterflies', ru: 'Гарпия, красный ара, бабочки морфо' }
    },
    {
      id: 'canopy',
      height: '25–45 m',
      sunlight: '60–80%',
      name: { uz: '2. Soyabon qatlami (Canopy)', en: '2. Canopy Layer', ru: '2. Полог леса (Кроны)' },
      desc: {
        uz: 'O‘rmonning asosiy “tomi” — zich bog‘langan shoxlar, lianalar va epifit orxideyalar. Amazonka hayvonot turlarining 70% dan ortig‘i aynan shu qavatda yashaydi.',
        en: 'A dense interlaced roof of branches, lianas, and bromeliads hosting over 70% of all rainforest wildlife.',
        ru: 'Сплошной зелёный купол ветвей и лиан, где обитает более 70% всех видов животных Амазонии.'
      },
      wildlife: { uz: 'Uch barmoqli yalqov, tukanlar, maymunlar, daraxt qurbaqalari', en: 'Three-toed sloth, toucans, spider monkeys, tree frogs', ru: 'Трёхпалый ленивец, туканы, обезьяны, древесные лягушки' }
    },
    {
      id: 'understory',
      height: '5–25 m',
      sunlight: '5–15%',
      name: { uz: '3. O‘rta qatlam (Understory)', en: '3. Understory Layer', ru: '3. Подлесок (Средний ярус)' },
      desc: {
        uz: 'Salqin, nam va yarim qorong‘i hudud. O‘simliklar oz quyosh nurini ushlash uchun juda keng barglar chiqaradi.',
        en: 'Humid, shaded mid-level where saplings and palms evolve oversized leaves to capture scarce filtered light.',
        ru: 'Влажный полутёмный ярус, где растения развивают огромные листья для улавливания рассеянного света.'
      },
      wildlife: { uz: 'Yaguar, daraxt boalari, kolibrilar, zaharli qurbaqalar', en: 'Jaguar, emerald tree boas, hummingbirds, poison dart frogs', ru: 'Ягуар, древесные удавы, колибри, древолазы' }
    },
    {
      id: 'floor',
      height: '0–5 m',
      sunlight: '1–2%',
      name: { uz: '4. O‘rmon tubi (Forest Floor)', en: '4. Forest Floor', ru: '4. Лесная подстилка (Нижний ярус)' },
      desc: {
        uz: 'Quyosh nurining atigi 1–2 foizi yetib keladi. Tushgan barglar zamburug‘lar va termitlar tomonidan bir necha hafta ichida qayta ishlanadi.',
        en: 'Only 1–2% of sunlight reaches the dark floor; fungi and termites recycle fallen leaves within weeks.',
        ru: 'Сюда доходит лишь 1–2% солнечного света; грибы и термиты перерабатывают опад за считанные недели.'
      },
      wildlife: { uz: 'Yashil anakonda, barg kesuvchi chumolilar, tapirlar, kaymanlar', en: 'Green anaconda, leafcutter ants, tapirs, caimans', ru: 'Зелёная анаконда, муравьи-листорезы, тапиры, кайманы' }
    }
  ],
  floraSummary: {
    uz: 'Ilmiy hisob-kitoblarga ko‘ra, Amazoniya havzasida taxminan 390 milliard dona daraxt va 16 000 ga yaqin daraxt turi o‘sadi. Bu o‘simliklar dunyosi nafaqat oziq-ovqat zanjiri, balki zamonaviy tibbiyot va kauchuk sanoati uchun ham bebaho manbadir.',
    en: 'Scientists estimate roughly 390 billion individual trees belonging to ~16,000 species grow across Amazonia, forming an irreplaceable botanical pharmacy and carbon vault.',
    ru: 'По оценкам учёных, в Амазонии растёт около 390 миллиардов деревьев, относящихся к ~16 000 видам, образуя крупнейший ботанический резервуар планеты.'
  },
  extraFlora: [
    {
      name: { uz: 'Kauchuk daraxti', en: 'Rubber Tree', ru: 'Гевея бразильская' },
      latin: 'Hevea brasiliensis',
      desc: { uz: 'Tabiiy lateks (rezina) ning asl vatani; XIX asrda Amazoniya iqtisodiyotini o‘zgartirgan.', en: 'Native source of natural latex rubber that transformed global industry.', ru: 'Природный источник натурального каучука.' }
    },
    {
      name: { uz: 'Braziliya yong‘og‘i', en: 'Brazil Nut Tree', ru: 'Бертолетия (Бразильский орех)' },
      latin: 'Bertholletia excelsa',
      desc: { uz: '50 metrgacha o‘sadi va faqat yovvoyi o‘rmon asalarilari orqali changlanadi — sun’iy plantatsiyada meva bermaydi.', en: 'Reaches 50 m and depends on wild orchid bees for pollination, thriving only in intact forest.', ru: 'Достигает 50 м и опыляется только дикими пчёлами в нетронутом лесу.' }
    },
    {
      name: { uz: 'Kapok (Seyba)', en: 'Kapok Tree', ru: 'Сейба (Хлопковое дерево)' },
      latin: 'Ceiba pentandra',
      desc: { uz: '60 metrgacha bo‘y cho‘zib, tayanch ildizlari bilan yuqori qatlamni (Emergent) tashkil qiladi.', en: 'Towers up to 60 m with massive buttress roots crowning the emergent layer.', ru: 'Гигант высотой до 60 м с мощными досковидными корнями.' }
    }
  ],
  ecology: {
    lungsMythTitle: {
      uz: 'Ilmiy aniqlik: “Sayyoraning o‘pkasi” afsonasi',
      en: 'Scientific Clarification: The “Lungs of the Planet” Myth',
      ru: 'Научное уточнение: миф о «лёгких планеты»'
    },
    lungsMythBody: {
      uz: 'Amazonka ko‘pincha “Yer kislorodining 20 foizini beradi” deb ataladi, ammo bu aniq emas: o‘rmon fotosintezda ishlab chiqargan kislorodning deyarli barchasini o‘zidagi daraxtlar nafas olishi, hayvonlar va mikroorganizmlar qayta iste’mol qiladi. Amazonkaning haqiqiy global xizmati — 150–200 milliard tonna uglerodni ushlab turuvchi ulkan ombor va Janubiy Amerika iqlimini boshqaruvchi “suv nasosi” ekanligidir.',
      en: 'While often called “20% of Earth’s oxygen”, the Amazon actually consumes nearly all the oxygen it produces through tree respiration and microbial decomposition. Its true planetary superpower is storing 150–200 billion tons of carbon and driving continental rainfall.',
      ru: 'Амазония потребляет почти весь кислород, который сама же вырабатывает, за счёт дыхания растений и микроорганизмов. Её главная планетарная роль — удержание 150–200 млрд тонн углерода и регулирование водного цикла.'
    },
    threats: {
      uz: 'Chorvachilik va qishloq xo‘jaligi uchun o‘rmonlarni kesish, qasddan yoqilgan yong‘inlar, noqonuniy oltin qazish (simob ifloslanishi) va qurg‘oqchilik o‘rmonni “savannalashuv” nuqtasiga yaqinlashtirmoqda.',
      en: 'Deforestation for ranching and soy, deliberate fires, illegal gold mining (mercury pollution), and severe droughts push the basin toward an ecological tipping point.',
      ru: 'Вырубка под пастбища, пожары, нелегальная добыча золота с ртутью и засухи приближают лес к точке невозврата.'
    },
    conservation: {
      uz: 'Mahalliy tub xalqlar hududlarini huquqiy himoya qilish, sun’iy yo‘ldosh orqali real vaqtda kesishlarni kuzatish va biologik koridorlarni kengaytirish eng samarali chora hisoblanadi.',
      en: 'Legally protecting Indigenous territories, satellite deforestation monitoring, and restoring riparian corridors prove the most effective conservation strategies.',
      ru: 'Защита территорий коренных народов, спутниковый мониторинг вырубок и создание биокоридоров — наиболее эффективные меры охраны.'
    }
  },
  hotspots: [
    {
      id: 'am-hs-1',
      type: 'geography',
      position: [-0.2, 0.2, -0.3],
      name: { uz: 'Suvlar uchrashuvi (Manaus)', en: 'Meeting of Waters (Manaus)', ru: 'Слияние вод (Манаус)' },
      subtitle: {
        uz: 'To‘q qora Rio-Negro va sarg‘ish Solimoens daryolari 6 km dan ortiq aralashmasdan yonma-yon oqadi.',
        en: 'Dark Rio Negro and sandy Solimões flow side by side for over 6 km without mixing.',
        ru: 'Тёмная Риу-Негру и жёлтая Солимойнс текут рядом более 6 км, не смешиваясь.'
      },
      description: {
        uz: 'Harorat, kislotalilik va oqim tezligi farqi bu ikki ulkan daryo o‘rtasida tabiiy chegara hosil qiladi.',
        en: 'Contrasting temperatures, pH, and velocities keep the two currents visibly distinct for miles.',
        ru: 'Разница температуры, кислотности и скорости течения создаёт чёткую природную границу.'
      }
    },
    {
      id: 'am-hs-2',
      type: 'geography',
      position: [4.2, 0.2, 0.4],
      name: { uz: 'Marajo oroli (~40 100 km²)', en: 'Marajó Island (~40,100 km²)', ru: 'Остров Маражо (~40 100 км²)' },
      subtitle: {
        uz: 'Amazonka Atlantikaga quyiladigan joyda hosil bo‘lgan dunyodagi eng katta daryo-dengiz oroli.',
        en: 'Earth’s largest fluvial-marine island perched right at the mouth of the Amazon.',
        ru: 'Крупнейший речной остров мира в устье Амазонки на границе с Атлантикой.'
      },
      description: {
        uz: 'Orol maydoni Shveysariyaga teng bo‘lib, mavsumiy suv toshqinlarida keng savannalari ko‘lga aylanadi.',
        en: 'Roughly the size of Switzerland, its wetlands flood seasonally with freshwater tides.',
        ru: 'По площади сопоставим со Швейцарией; в сезон дождей его равнины затапливаются.'
      }
    },
    {
      id: 'am-hs-3',
      type: 'geography',
      position: [-4.5, 1.4, -0.9],
      name: { uz: 'And tog‘lari — Daryo boshlanishi', en: 'Andean Headwaters', ru: 'Истоки в Андах' },
      subtitle: {
        uz: 'Peru Andlarining 5 000 m balandlikdagi muzliklaridan Amazonkaning ilk irmoqlari boshlanadi.',
        en: 'High-altitude glaciers in the Peruvian Andes feed the mighty Amazon’s headwaters.',
        ru: 'Ледники Перуанских Анд на высоте свыше 5 000 м дают начало великой реке.'
      },
      description: {
        uz: 'Tog‘lardan oqib tushgan minerallarga boy cho‘kindilar butun Amazonka pasttekisligini oziqlantiradi.',
        en: 'Mineral-rich Andean sediments fertilize floodplains thousands of kilometers downstream.',
        ru: 'Богатые минералами осадки с Анд удобряют поймы на тысячи километров ниже по течению.'
      }
    },
    {
      id: 'am-hs-4',
      type: 'biology',
      position: [-1.8, 1.3, 2.3],
      name: { uz: 'Soyabon qatlami (Ara va Yalqov)', en: 'Canopy Zone (Macaws & Sloths)', ru: 'Полог леса (Ара и ленивцы)' },
      subtitle: {
        uz: '30–45 metr balandlikda qizil ara to‘tilari, uch barmoqli yalqovlar va garpiya burgutlari yashaydi.',
        en: '30–45 meters aloft, scarlet macaws, three-toed sloths, and harpy eagles rule the treetops.',
        ru: 'На высоте 30–45 м среди крон живут красные ара, ленивцы и гарпии.'
      },
      description: {
        uz: '3D paneldagi “O‘rmonning 4 qatlami” tugmalarini bosib har bir qavatni alohida o‘rganishingiz mumkin.',
        en: 'Use the 4-Layer Forest filter above to peel back each canopy level interactively.',
        ru: 'Используйте фильтр «4 яруса леса» выше, чтобы заглянуть внутрь каждого уровня.'
      }
    },
    {
      id: 'am-hs-5',
      type: 'biology',
      position: [1.5, 0.2, 0.5],
      name: { uz: 'Daryo tubi (Boto delfini va Piranya)', en: 'River Channel (Boto & Piranha)', ru: 'Русло реки (Бото и пираньи)' },
      subtitle: {
        uz: 'Loyqa daryo suvlarida pushti daryo delfini (boto), qizil qorinli piranya va yashil anakonda yashaydi.',
        en: 'Murky river channels shelter pink river dolphins, red-bellied piranhas, and green anacondas.',
        ru: 'В водах реки обитают розовые дельфины бото, пираньи и зелёные анаконды.'
      },
      description: {
        uz: 'Boto delfinlari exolokatsiya va egiluvchan bo‘yni yordamida suv bosgan o‘rmon daraxtlari orasida bemalol suzadi.',
        en: 'Unfused neck vertebrae let pink river dolphins weave smoothly between submerged tree trunks.',
        ru: 'Подвижная шея позволяет розовому дельфину лавировать между затопленными стволами.'
      }
    },
    {
      id: 'am-hs-6',
      type: 'ecology',
      position: [1.9, 0.8, -2.5],
      name: { uz: 'Ekologik qo‘riqxona va uglerod ombori', en: 'Protected Reserve & Carbon Vault', ru: 'Заповедная зона и хранилище углерода' },
      subtitle: {
        uz: '150–200 milliard tonna uglerodni saqlab turuvchi sayyoramizning eng yirik biologik barqarorlashtiruvchisi.',
        en: 'Earth’s largest terrestrial carbon sink locking away 150–200 billion tons of carbon.',
        ru: 'Крупнейшее наземное хранилище углерода (150–200 млрд тонн) и регулятор климата.'
      },
      description: {
        uz: 'Yaguar kabi cho‘qqi yirtqichlarining saqlanishi butun o‘rmon ekotizimining sog‘lomligini ko‘rsatadi.',
        en: 'Healthy jaguar populations serve as an umbrella indicator for intact rainforest ecosystems.',
        ru: 'Сохранение ягуаров служит главным индикатором здоровья всей экосистемы.'
      }
    }
  ],
  species: [
    {
      id: 'jaguar',
      name: { uz: 'Yaguar', en: 'Jaguar', ru: 'Ягуар' },
      scientificName: 'Panthera onca',
      category: 'mammal',
      endemic: false,
      iucn: 'NT',
      image: '',
      habitat: { uz: 'Amazonkaning zich o‘rmonlari va daryo qirg‘oqlari', en: 'Dense Amazonian rainforests and riverbanks', ru: 'Густые леса Амазонии и берега рек' },
      diet: { uz: 'Kapibara, kayman, tapir, dengiz toshbaqalari va yirik baliqlar', en: 'Capybaras, caimans, tapirs, turtles, and large fish', ru: 'Капибары, кайманы, тапиры, черепахи и крупная рыба' },
      sizeWeight: { uz: 'Uzunligi 1.2–1.8 m · 56–110 kg', en: 'Length 1.2–1.8 m · 56–110 kg', ru: 'Длина 1,2–1,8 м · 56–110 кг' },
      lifespan: { uz: '12–15 yil', en: '12–15 years', ru: '12–15 лет' },
      population: { uz: 'Xavfga yaqin (NT), Amazoniya asosiy tayanch hududi', en: 'Near Threatened (NT); Amazonia is its primary stronghold', ru: 'Близок к уязвимому (NT); Амазония — главный оплот вида' },
      threats: { uz: 'O‘rmonlar kesilishi, brakonyerlik va yaylovlar kengayishi', en: 'Deforestation, poaching, and habitat fragmentation', ru: 'Вырубка лесов, браконьерство и фрагментация ареала' },
      facts: [
        { uz: 'Barcha mushuksimonlar orasida tana vazniga nisbatan eng kuchli tishlash kuchiga ega — toshbaqa qalqonini chaqa oladi.', en: 'Possesses the strongest bite force relative to size of any big cat, able to pierce turtle shells.', ru: 'Обладает самым мощным укусом среди кошачьих — прокусывает панцири черепах.' },
        { uz: 'Boshqa mushuklardan farqli o‘laroq suvni yaxshi ko‘radi va kaymanlarni daryoda ovlaydi.', en: 'An exceptional swimmer that regularly hunts caimans directly in rivers.', ru: 'Прекрасно плавает и охотится на кайманов прямо в воде.' },
        { uz: 'Amerika qit’asining eng yirik yirtqich mushugi.', en: 'The largest wild cat in the Americas.', ru: 'Крупнейшая дикая кошка Американского континента.' }
      ]
    },
    {
      id: 'pink-river-dolphin',
      name: { uz: 'Pushti daryo delfini (Boto)', en: 'Amazon River Dolphin (Boto)', ru: 'Амазонский розовый дельфин (Бото)' },
      scientificName: 'Inia geoffrensis',
      category: 'marine',
      endemic: true,
      iucn: 'EN',
      image: '',
      habitat: { uz: 'Amazonka va Orinoko daryolari hamda suv bosgan varzea o‘rmonlari', en: 'Amazon and Orinoco rivers and flooded Várzea forests', ru: 'Реки Амазонка и Ориноко, затопленные леса варзеа' },
      diet: { uz: '50 dan ortiq chuchuk suv baliqlari, qisqichbaqalar va mayda toshbaqalar', en: 'Over 50 species of freshwater fish, crabs, and river turtles', ru: 'Более 50 видов речных рыб, крабы и мелкие черепахи' },
      sizeWeight: { uz: 'Uzunligi 2.0–2.5 m · 100–185 kg', en: 'Length 2.0–2.5 m · 100–185 kg', ru: 'Длина 2,0–2,5 м · 100–185 кг' },
      lifespan: { uz: '20–30 yil', en: '20–30 years', ru: '20–30 лет' },
      population: { uz: 'Xavf ostida (EN), soni kamayib bormoqda', en: 'Endangered (EN) with declining populations', ru: 'Под угрозой исчезновения (EN), численность падает' },
      threats: { uz: 'Gidroelektr to‘g‘onlari, simob ifloslanishi va baliq to‘rlari', en: 'Hydroelectric dams, mercury mining pollution, and gillnets', ru: 'ГЭС, загрязнение ртутью и рыболовные сети' },
      facts: [
        { uz: 'Bo‘yin umurtqalari birikmagan — boshini 90 darajaga burib daraxtlar orasida suza oladi.', en: 'Unfused neck vertebrae allow it to turn its head 90° while weaving through flooded trees.', ru: 'Несросшиеся шейные позвонки позволяют поворачивать голову на 90°.' },
        { uz: 'Kulrang tug‘ilib, yoshi o‘tgan sari terisi yorqin pushti tusga kiradi.', en: 'Born grey, adults gradually turn bright pink with age and blood-vessel proximity.', ru: 'Рождается серым, но с возрастом приобретает ярко-розовый оттенок.' },
        { uz: 'Dunyodagi eng yirik chuchuk suv delfini.', en: 'The largest species of freshwater river dolphin on Earth.', ru: 'Крупнейший пресноводный дельфин в мире.' }
      ]
    },
    {
      id: 'green-anaconda',
      name: { uz: 'Yashil anakonda', en: 'Green Anaconda', ru: 'Зелёная (гигантская) анаконда' },
      scientificName: 'Eunectes murinus',
      category: 'reptile',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Sekin oquvchi Amazonka irmoqlari, botqoqliklar va ko‘llar', en: 'Slow-moving Amazonian tributaries, swamps, and oxbow lakes', ru: 'Тихие притоки Амазонки, болота и старицы' },
      diet: { uz: 'Kapibara, kayman, qushlar, kiyik va yirik baliqlar', en: 'Capybaras, caimans, birds, deer, and large fish', ru: 'Капибары, кайманы, птицы, олени и крупная рыба' },
      sizeWeight: { uz: 'Uzunligi 5–7 m · 70–150+ kg', en: 'Length 5–7 m · 70–150+ kg', ru: 'Длина 5–7 м · 70–150+ кг' },
      lifespan: { uz: '10–15 yil (tabiatda)', en: '10–15 years in the wild', ru: '10–15 лет в природе' },
      population: { uz: 'Barqaror (LC)', en: 'Stable (LC)', ru: 'Стабильная (LC)' },
      threats: { uz: 'Botqoqliklarning quritilishi va noqonuniy ov', en: 'Wetland drainage and localized hunting', ru: 'Осушение болот и отлов' },
      facts: [
        { uz: 'Vazni bo‘yicha sayyoradagi eng og‘ir ilon — zaharsiz, o‘ljasini siqib tutadi.', en: 'The heaviest snake species on Earth; non-venomous constrictor.', ru: 'Самая тяжёлая змея планеты; не ядовита, душит добычу кольцами.' },
        { uz: 'Ko‘zlari va burun teshiklari boshining tepasida joylashgani uchun suv ostida yashirinib nafas oladi.', en: 'Eyes and nostrils sit atop its head like a crocodile for stealth ambush.', ru: 'Глаза и ноздри расположены на макушке для засады под водой.' },
        { uz: 'Urg‘ochilari erkaklaridan ancha yirik va tirik bolalar tug‘adi.', en: 'Females grow dramatically larger than males and give birth to live young.', ru: 'Самки значительно крупнее самцов и являются живородящими.' }
      ]
    },
    {
      id: 'red-bellied-piranha',
      name: { uz: 'Qizil qorinli piranya', en: 'Red-bellied Piranha', ru: 'Краснобрюхая пиранья' },
      scientificName: 'Pygocentrus nattereri',
      category: 'marine',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Amazonka havzasining iliq, loyqa daryolari va ko‘llari', en: 'Warm, murky rivers and lakes across the Amazon Basin', ru: 'Тёплые мутные реки и озёра бассейна Амазонки' },
      diet: { uz: 'Baliqlar, hasharotlar, urug‘lar va daryo o‘laksalari', en: 'Fish, insects, fallen seeds, and carrion', ru: 'Рыба, насекомые, семена и падаль' },
      sizeWeight: { uz: 'Uzunligi 20–33 sm · 1–3 kg', en: 'Length 20–33 cm · 1–3 kg', ru: 'Длина 20–33 см · 1–3 кг' },
      lifespan: { uz: '8–10 yil', en: '8–10 years', ru: '8–10 лет' },
      population: { uz: 'Keng tarqalgan (LC)', en: 'Abundant (LC)', ru: 'Многочисленна (LC)' },
      threats: { uz: 'Daryo ifloslanishi va suv harorati keskin o‘zgarishi', en: 'Localized river pollution and extreme droughts', ru: 'Загрязнение рек и экстремальные засухи' },
      facts: [
        { uz: 'Guruh bo‘lib suzishi ko‘pincha hujum uchun emas, balki kayman va delfinlardan himoyalanish uchundir.', en: 'Schools primarily for defense against caimans and river dolphins rather than hunting.', ru: 'Сбивается в стаи прежде всего для защиты от кайманов и дельфинов.' },
        { uz: 'Uchburchak o‘tkir tishlari bir-biriga qulflanib, o‘z vaznidan 30 barobar kuchli tishlaydi.', en: 'Interlocking razor teeth deliver a bite force up to 30 times its body weight.', ru: 'Треугольные зубы смыкаются с силой, в 30 раз превышающей вес самой рыбы.' },
        { uz: 'Suv ostida ogohlantiruvchi “vovullash”ga o‘xshash tovush chiqara oladi.', en: 'Produces audible barking sounds underwater using its swim bladder.', ru: 'Способна издавать под водой предупреждающие звуки плавательным пузырём.' }
      ]
    },
    {
      id: 'scarlet-macaw',
      name: { uz: 'Qizil ara to‘tisi', en: 'Scarlet Macaw', ru: 'Красный ара' },
      scientificName: 'Ara macao',
      category: 'bird',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Amazonkaning yuqori soyabon (Canopy) va Emergent qatlamlari', en: 'Canopy and emergent layers of humid Amazonian forests', ru: 'Верхний ярус и полог тропических лесов Амазонии' },
      diet: { uz: 'Qattiq yong‘oqlar, mevalar, urug‘lar va daryo bo‘yi loyi', en: 'Hard nuts, rainforest fruits, seeds, and mineral-rich river clay', ru: 'Твёрдые орехи, плоды, семена и минеральная глина' },
      sizeWeight: { uz: 'Uzunligi 80–90 sm · 1.0–1.2 kg', en: 'Length 80–90 cm · 1.0–1.2 kg', ru: 'Длина 80–90 см · 1,0–1,2 кг' },
      lifespan: { uz: '40–50 yil (tabiatda)', en: '40–50 years in the wild', ru: '40–50 лет в дикой природе' },
      population: { uz: 'Amazoniyada keng tarqalgan, ayrim hududlarda kamaymoqda', en: 'Widespread in Amazonia, declining locally from capture', ru: 'Распространён в Амазонии, локально страдает от отлова' },
      threats: { uz: 'Baland uya daraxtlarining kesilishi va noqonuniy qush savdosi', en: 'Loss of tall nesting trees and illegal pet trade', ru: 'Вырубка высоких деревьев и нелегальная торговля' },
      facts: [
        { uz: 'Zaharli urug‘lardagi toksinlarni neytrallash uchun daryo qirg‘og‘idagi maxsus loyni (“clay lick”) yeydi.', en: 'Visits river clay licks to eat mineral clay that neutralizes toxins in unripe seeds.', ru: 'Поедает береговую глину, нейтрализующую токсины незрелых семян.' },
        { uz: 'Umrbod bitta juft bilan yashaydi va osmonda yonma-yon uchadi.', en: 'Forms lifelong monogamous pairs that fly wingtip to wingtip.', ru: 'Образует пары на всю жизнь и летает бок о бок.' },
        { uz: 'Soatiga 56 km tezlikda ucha oladi.', en: 'Capable of flying at speeds up to 56 km/h above the canopy.', ru: 'Развивает в полёте скорость до 56 км/ч.' }
      ]
    },
    {
      id: 'harpy-eagle',
      name: { uz: 'Garpiya burguti', en: 'Harpy Eagle', ru: 'Южноамериканская гарпия' },
      scientificName: 'Harpia harpyja',
      category: 'bird',
      endemic: false,
      iucn: 'VU',
      image: '',
      habitat: { uz: 'Baland kapok daraxtlari va buzilmagan Amazonka o‘rmoni', en: 'Intact lowland rainforests and towering emergent kapok trees', ru: 'Нетронутые дождевые леса и гигантские деревья сейба' },
      diet: { uz: 'Yalqovlar, maymunlar, opossumlar va yirik qushlar', en: 'Sloths, monkeys, opossums, and large canopy birds', ru: 'Ленивцы, обезьяны, опоссумы и крупные птицы' },
      sizeWeight: { uz: 'Qanot kengligi 2.0 m · 6–9 kg', en: 'Wingspan 2.0 m · 6–9 kg', ru: 'Размах крыльев 2,0 м · 6–9 кг' },
      lifespan: { uz: '25–35 yil', en: '25–35 years', ru: '25–35 лет' },
      population: { uz: 'Zaif (VU), keng uzluksiz o‘rmon talab qiladi', en: 'Vulnerable (VU); requires vast unbroken forest territory', ru: 'Уязвимый вид (VU), нуждается в огромных лесных массивах' },
      threats: { uz: 'O‘rmonlar kesilishi va ovlanishi', en: 'Deforestation and shooting', ru: 'Вырубка лесов и браконьерство' },
      facts: [
        { uz: 'Orqa tirnog‘i 10–13 sm uzunlikda — grizli ayig‘i tirnog‘i bilan teng!', en: 'Rear talons reach 10–13 cm — as long as a grizzly bear’s claws.', ru: 'Задние когти достигают 10–13 см — как у медведя гризли.' },
        { uz: 'Dunyodagi eng qudratli yirtqich qushlardan biri bo‘lib, o‘z vazniga teng o‘ljani ko‘tara oladi.', en: 'Among the world’s most powerful raptors, lifting prey matching its own weight.', ru: 'Одна из сильнейших хищных птиц мира, способная унести ленивца с ветки.' },
        { uz: 'Juftliklar har 2–3 yilda atigi bitta jo‘ja ulg‘aytiradi.', en: 'Pairs raise only a single chick every two to three years.', ru: 'Пара выращивает лишь одного птенца раз в 2–3 года.' }
      ]
    },
    {
      id: 'three-toed-sloth',
      name: { uz: 'Uch barmoqli yalqov', en: 'Brown-throated Three-toed Sloth', ru: 'Бурогорлый трёхпалый ленивец' },
      scientificName: 'Bradypus variegatus',
      category: 'mammal',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Amazonka soyabon (Canopy) qatlamidagi tsekropiya daraxtlari', en: 'Canopy treetops of Amazonian rainforests', ru: 'Кроны деревьев в пологе Амазонии' },
      diet: { uz: 'Daraxt barglari, kurtaklar va yosh novdalar', en: 'Leaves, tender buds, and young shoots', ru: 'Листья, почки и молодые побеги' },
      sizeWeight: { uz: 'Uzunligi 50–60 sm · 3.5–4.5 kg', en: 'Length 50–60 cm · 3.5–4.5 kg', ru: 'Длина 50–60 см · 3,5–4,5 кг' },
      lifespan: { uz: '20–30 yil', en: '20–30 years', ru: '20–30 лет' },
      population: { uz: 'Barqaror (LC)', en: 'Stable (LC)', ru: 'Стабильная (LC)' },
      threats: { uz: 'O‘rmonlarning parchalanishi va elektr simlari', en: 'Forest fragmentation and power lines', ru: 'Фрагментация лесов и линии электропередач' },
      facts: [
        { uz: 'Yungida yashil suvo‘tlar o‘sadi — bu unga daraxt barglari orasida ajoyib yashil niqob beradi.', en: 'Symbiotic green algae grow in its grooved fur, camouflaging it among leaves.', ru: 'В его шерсти растут зелёные водоросли, обеспечивая идеальный камуфляж.' },
        { uz: 'Quruqlikda juda sekin bo‘lsa-da, suvda 3 barobar tezroq va mohirona suzadi.', en: 'Swims three times faster in rivers than it moves on land.', ru: 'В воде плавает в три раза быстрее, чем передвигается по суше.' },
        { uz: 'Metabolizmi shu qadar sekin-ki, bitta bargni hazm qilishga bir oygacha vaqt ketishi mumkin.', en: 'An ultra-slow metabolism can take weeks to digest a single leafy meal.', ru: 'Из-за сверхмедленного обмена веществ переваривание листьев занимает недели.' }
      ]
    },
    {
      id: 'victoria-amazonica',
      name: { uz: 'Viktoriya regiya nilufari', en: 'Giant Amazon Water Lily', ru: 'Виктория амазонская' },
      scientificName: 'Victoria amazonica',
      category: 'plant',
      endemic: true,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Amazonka havzasining tinch sayoz ko‘rfazlari va ko‘llari', en: 'Calm backwaters and oxbow lakes of the Amazon Basin', ru: 'Тихие заводи и озёра бассейна Амазонки' },
      diet: { uz: 'Fotosintez; suv tubidagi boy loydan oziqlanadi', en: 'Photosynthetic; rooted in nutrient-rich river silt', ru: 'Фотосинтез; укореняется в плодородном иле' },
      sizeWeight: { uz: 'Barg diametri 2–3 metr · 30–40 kg yukni ko‘taradi', en: 'Leaf diameter 2–3 m · supports up to 30–40 kg', ru: 'Диаметр листа 2–3 м · выдерживает до 30–40 кг' },
      lifespan: { uz: 'Ko‘p yillik suv o‘simligi', en: 'Perennial aquatic plant', ru: 'Многолетнее водное растение' },
      population: { uz: 'Barqaror (LC)', en: 'Stable (LC)', ru: 'Стабильная (LC)' },
      threats: { uz: 'Suv havzalarining ifloslanishi va qurg‘oqchilik', en: 'Waterway pollution and severe dry spells', ru: 'Загрязнение водоёмов и засухи' },
      facts: [
        { uz: 'Bargi ostidagi qovurg‘asimon havo kameralari uni 30–40 kg yukni ko‘taradigan tirik solga aylantiradi.', en: 'Ribbed air-filled undersides allow a single leaf to float 30–40 kg of evenly distributed weight.', ru: 'Ребристая нижняя структура листа позволяет удерживать вес до 30–40 кг.' },
        { uz: 'Guli birinchi kecha oppoq ochiladi, ikkinchi kecha esa pushti rangga kirib so‘ladi.', en: 'Blooms pure white on its first night, then turns pink on the second night.', ru: 'В первую ночь цветок белый, а на вторую становится розовым.' },
        { uz: '1851-yilgi London Kristall Saroyi me’morchiligi aynan shu barg tuzilishidan ilhomlangan.', en: 'Its structural leaf veins inspired the architecture of London’s 1851 Crystal Palace.', ru: 'Строение её листа вдохновило архитектора Хрустального дворца в Лондоне.' }
      ]
    }
  ],
  quiz: [
    {
      question: { uz: 'Amazonka havzasi Janubiy Amerikaning nechta davlatini qamrab oladi?', en: 'How many South American countries/territories does the Amazon Basin span?', ru: 'Сколько стран Южной Америки охватывает бассейн Амазонки?' },
      options: { uz: ['3 ta', '5 ta', '9 ta', '14 ta'], en: ['3', '5', '9', '14'], ru: ['3', '5', '9', '14'] },
      correctIndex: 2,
      explanation: { uz: 'Havza Braziliya, Peru, Kolumbiya, Venesuela, Ekvador, Boliviya, Gayana, Surinam va Fransiya Gvianasini qamrab oladi.', en: 'The basin stretches across nine nations and territories, with ~60% in Brazil.', ru: 'Бассейн охватывает 9 стран и территорий, около 60% приходится на Бразилию.' }
    },
    {
      question: { uz: 'Manaus yaqinida aralashmasdan yonma-yon oquvchi ikki daryo qaysilar?', en: 'Which two rivers flow side by side without mixing at Manaus?', ru: 'Какие две реки текут рядом, не смешиваясь у Манауса?' },
      options: { uz: ['Nil va Kongo', 'Rio-Negro va Solimoens', 'Parana va Orinoko', 'Missisipi va Missuri'], en: ['Nile & Congo', 'Rio Negro & Solimões', 'Paraná & Orinoco', 'Mississippi & Missouri'], ru: ['Нил и Конго', 'Риу-Негру и Солимойнс', 'Парана и Ориноко', 'Миссисипи и Миссури'] },
      correctIndex: 1,
      explanation: { uz: 'Qora Rio-Negro va sarg‘ish Solimoens 6 km dan ortiq yonma-yon oqib, keyin Amazonkani hosil qiladi.', en: 'Dark Rio Negro and sandy Solimões run parallel for over 6 km due to temperature and density differences.', ru: 'Тёмная Риу-Негру и жёлтая Солимойнс не смешиваются более 6 км из-за разницы плотностей.' }
    },
    {
      question: { uz: 'Amazonka o‘rmoni tubiga (Forest floor) quyosh nurining qancha qismi yetib keladi?', en: 'Roughly what percentage of sunlight reaches the Amazon forest floor?', ru: 'Какая доля солнечного света достигает лесной подстилки Амазонии?' },
      options: { uz: ['50%', '25%', '1–2%', '80%'], en: ['50%', '25%', '1–2%', '80%'], ru: ['50%', '25%', '1–2%', '80%'] },
      correctIndex: 2,
      explanation: { uz: 'Zich soyabon qatlami quyosh nurining 98% dan ortig‘ini to‘sib qoladi.', en: 'The dense upper canopy blocks over 98% of direct sunlight.', ru: 'Плотный полог леса задерживает более 98% солнечного света.' }
    },
    {
      question: { uz: 'Amazonkaning global iqlimdagi eng muhim real xizmati nima?', en: 'What is the Amazon’s most crucial real role in Earth’s climate?', ru: 'Какова главная реальная роль Амазонии в климате Земли?' },
      options: { uz: ['Faqat kislorod eksporti', '150–200 mlrd tonna uglerodni ushlab turish va suv aylanishi', 'Okean sho‘rligini oshirish', 'Vulqonlarni sovitish'], en: ['Net oxygen export only', 'Storing 150–200B tons of carbon and driving rainfall', 'Increasing ocean salinity', 'Cooling volcanoes'], ru: ['Только экспорт кислорода', 'Удержание 150–200 млрд тонн углерода и круговорот воды', 'Повышение солёности океана', 'Охлаждение вулканов'] },
      correctIndex: 1,
      explanation: { uz: 'O‘rmon o‘zi chiqargan kislorodning katta qismini o‘zi sarflaydi; uning asosiy ahamiyati uglerod ombori va “uchuvchi daryolar”dir.', en: 'The forest consumes most of the oxygen it produces; its true value is carbon storage and regional hydrology.', ru: 'Лес сам потребляет почти весь свой кислород, но удерживает колоссальные запасы углерода.' }
    },
    {
      question: { uz: 'Amazonka quyilish joyidagi eng yirik daryo-dengiz oroli qanday nomlanadi?', en: 'What is the huge island located at the mouth of the Amazon River?', ru: 'Как называется крупнейший остров в устье Амазонки?' },
      options: { uz: ['Madagaskar', 'Marajo oroli', 'Galapagos', 'Sokotra'], en: ['Madagascar', 'Marajó Island', 'Galápagos', 'Socotra'], ru: ['Мадагаскар', 'Остров Маражо', 'Галапагосы', 'Сокотра'] },
      correctIndex: 1,
      explanation: { uz: 'Marajo oroli ~40 100 km² maydonga ega bo‘lib, dunyodagi eng yirik daryo-dengiz orolidir.', en: 'Marajó Island spans ~40,100 km² right where the Amazon meets the Atlantic.', ru: 'Остров Маражо площадью ~40 100 км² — крупнейший речной остров Земли.' }
    },
    {
      question: { uz: 'Pushti daryo delfini (Boto) suv bosgan daraxtlar orasida qanday oson buriladi?', en: 'What anatomical trait lets the pink river dolphin navigate flooded forests?', ru: 'Какая особенность позволяет розовому дельфину бото легко маневрировать среди деревьев?' },
      options: { uz: ['Qanotlari bor', 'Bo‘yin umurtqalari birikmagan (90° buriladi)', 'Oyoqlari bor', 'Toshbaqa qalqoni bor'], en: ['Wings', 'Unfused neck vertebrae allowing 90° turns', 'Legs', 'Armored shell'], ru: ['Крылья', 'Несросшиеся шейные позвонки (поворот на 90°)', 'Лапы', 'Панцирь'] },
      correctIndex: 1,
      explanation: { uz: 'Dengiz delfinlaridan farqli ravishda botoning bo‘yin umurtqalari harakatchan bo‘ladi.', en: 'Unlike marine dolphins, its unfused neck vertebrae give extraordinary flexibility.', ru: 'В отличие от морских дельфинов, шейные позвонки бото не срослись.' }
    },
    {
      question: { uz: 'Qizil ara to‘tilari daryo qirg‘og‘idagi loyni nima uchun yeydi?', en: 'Why do scarlet macaws eat clay along Amazonian riverbanks?', ru: 'Зачем красные ара едят береговую глину на реках Амазонии?' },
      options: { uz: ['Uya qurish uchun', 'Urug‘lardagi toksinlarni neytrallash va mineral olish uchun', 'Suv ichish o‘rniga', 'Patlarini bo‘yash uchun'], en: ['Nest building', 'To neutralize seed toxins and gain minerals', 'Instead of water', 'To dye feathers'], ru: ['Для гнезда', 'Чтобы нейтрализовать токсины семян и получить минералы', 'Вместо воды', 'Для окраски перьев'] },
      correctIndex: 1,
      explanation: { uz: 'Loydagi minerallar xom urug‘lardagi zaharli moddalarni bog‘lab zararsizlantiradi.', en: 'Clay minerals bind alkaloids from unripe seeds and provide sodium.', ru: 'Минералы глины связывают алкалоиды незрелых семян и восполняют натрий.' }
    },
    {
      question: { uz: 'Amazonka dunyo okeanlariga quyiladigan daryo chuchuk suvining qancha qismini beradi?', en: 'Roughly what share of global river freshwater discharge comes from the Amazon?', ru: 'Какую долю мирового речного стока пресной воды обеспечивает Амазонка?' },
      options: { uz: ['2%', '5%', '20%', '65%'], en: ['2%', '5%', '20%', '65%'], ru: ['2%', '5%', '20%', '65%'] },
      correctIndex: 2,
      explanation: { uz: 'Amazonka o‘rtacha soniyasiga 209 000 m³ suv quyib, dunyo daryo suvining ~20% ini tashkil etadi.', en: 'Discharging ~209,000 m³/s, the Amazon accounts for roughly 20% of global river runoff.', ru: 'Амазонка обеспечивает около 20% всего пресноводного речного стока планеты.' }
    },
    {
      question: { uz: 'Garpiya burgutining orqa tirnog‘i uzunligi qaysi hayvonnikiga teng?', en: 'A harpy eagle’s rear talon rivals the claw size of which animal?', ru: 'С когтями какого животного сопоставимы задние когти гарпии?' },
      options: { uz: ['Uy mushugi', 'Grizli ayig‘i (10–13 sm)', 'Quyon', 'Tulki'], en: ['House cat', 'Grizzly bear (10–13 cm)', 'Rabbit', 'Fox'], ru: ['Домашней кошки', 'Медведя гризли (10–13 см)', 'Кролика', 'Лисы'] },
      correctIndex: 1,
      explanation: { uz: '10–13 sm lik tirnoqlar garpiyaga daraxt shoxlaridan yalqov va maymunlarni tutishga imkon beradi.', en: 'Its 10–13 cm talons match a grizzly bear’s claws in length.', ru: 'Когти длиной 10–13 см позволяют гарпии срывать ленивцев с веток.' }
    },
    {
      question: { uz: 'Viktoriya regiya nilufarining bitta bargi qancha yukni ko‘tara oladi?', en: 'How much evenly distributed weight can a giant Victoria amazonica leaf support?', ru: 'Какой вес способен выдержать лист гигантской кувшинки Виктория амазонская?' },
      options: { uz: ['1 kg', '5 kg', '30–40 kg', '500 kg'], en: ['1 kg', '5 kg', '30–40 kg', '500 kg'], ru: ['1 кг', '5 кг', '30–40 кг', '500 кг'] },
      correctIndex: 2,
      explanation: { uz: 'Ostidagi qovurg‘asimon havo kameralari tufayli 2–3 metrli barg 30–40 kg yukni ko‘taradi.', en: 'Air-filled ribs beneath the 2–3 m leaf float 30–40 kg.', ru: 'Ребристая структура листа диаметром до 3 м выдерживает 30–40 кг.' }
    },
    {
      question: { uz: 'Uch barmoqli yalqovning yungi nima uchun yashil tusga kiradi?', en: 'Why does a three-toed sloth’s fur often appear greenish?', ru: 'Почему шерсть трёхпалого ленивца часто имеет зеленоватый оттенок?' },
      options: { uz: ['Yungida simbiotik suvo‘tlar o‘sadi', 'Maysada dumalaydi', 'Tug‘ma yashil', 'Daryo suvidan'], en: ['Symbiotic algae grow in its fur', 'Rolling in grass', 'Born bright green', 'River mud'], ru: ['В шерсти растут симбиотические водоросли', 'Катается по траве', 'Рождается зелёным', 'Речной ил'] },
      correctIndex: 0,
      explanation: { uz: 'Nam iqlimda yalqov yungida suvo‘tlar o‘sib, uni yirtqichlardan ajoyib niqoblaydi.', en: 'Microscopic algae thrive in its fur, providing natural canopy camouflage.', ru: 'Водоросли в шерсти обеспечивают ленивцу идеальную маскировку в кронах.' }
    },
    {
      question: { uz: 'Yomg‘ir mavsumida suv bosadigan Amazonka pasttekislik o‘rmonlari nima deb ataladi?', en: 'What are the seasonally flooded whitewater forests of the Amazon called?', ru: 'Как называются сезонно затапливаемые леса поймы Амазонки?' },
      options: { uz: ['Tundra', 'Varzea (Várzea)', 'Savanna', 'Tayga'], en: ['Tundra', 'Várzea', 'Savanna', 'Taiga'], ru: ['Тундра', 'Варзеа (Várzea)', 'Саванна', 'Тайга'] },
      correctIndex: 1,
      explanation: { uz: 'Mavsumiy suv toshqinida daryo 10–15 m ko‘tarilib, varzea o‘rmonlarini suv bilan qoplaydi.', en: 'Várzea floodplains submerge under 10–15 m of nutrient-rich river water each wet season.', ru: 'Пойменные леса варзеа ежегодно затапливаются на 10–15 метров.' }
    }
  ]
};
