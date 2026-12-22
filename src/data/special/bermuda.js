export const bermuda = {
  id: 'bermuda-triangle',
  kind: 'special',
  specialType: 'ocean',
  biome: 'atoll',
  ocean: 'atlantic',
  coordinates: { lat: 25.0, lng: -71.0 },
  triangleVertices: [
    { id: 'miami', lat: 25.76, lng: -80.19, label: { uz: 'Mayami', en: 'Miami', ru: 'Майами' } },
    { id: 'bermuda', lat: 32.3, lng: -64.75, label: { uz: 'Bermud orollari', en: 'Bermuda', ru: 'Бермудские о-ва' } },
    { id: 'puerto-rico', lat: 18.46, lng: -66.1, label: { uz: 'Puerto-Riko', en: 'Puerto Rico', ru: 'Пуэрто-Рико' } }
  ],
  areaKm2: 1300000,
  areaLabel: { uz: '1,3–3,9 mln km² (rasmiy chegarasiz)', en: '1.3–3.9M km² (no official boundary)', ru: '1,3–3,9 млн км² (без офиц. границ)' },
  maxDepthM: 8376,
  videoUrl: '',
  coverImage: '',
  gallery: [
    { id: 'bt-1', theme: 'reef', caption: { uz: 'Bermud orollari atrofidagi marjon riflari', en: 'Coral reefs encircling Bermuda', ru: 'Коралловые рифы вокруг Бермуд' } },
    { id: 'bt-2', theme: 'marine', caption: { uz: 'Sargasso dengizining oltinrang suvo‘tlari', en: 'Floating sargassum mats of the Sargasso Sea', ru: 'Плавающие водоросли Саргассова моря' } },
    { id: 'bt-3', theme: 'lagoon', caption: { uz: 'Puerto-Riko cho‘kmasi — Atlantikaning eng chuqur qismi', en: 'Puerto Rico Trench — deepest point in the Atlantic', ru: 'Жёлоб Пуэрто-Рико — глубочайшая точка Атлантики' } },
    { id: 'bt-4', theme: 'cliffs', caption: { uz: 'Shimoliy Atlantika tropik bo‘roni fronti', en: 'North Atlantic tropical storm front', ru: 'Фронт тропического шторма в Атлантике' } }
  ],
  name: { uz: 'Bermuda uchburchagi', en: 'Bermuda Triangle', ru: 'Бермудский треугольник' },
  regionLabel: { uz: 'Shimoliy Atlantika okeani · Okean hududi', en: 'North Atlantic Ocean · Ocean Region', ru: 'Северная Атлантика · Океанический регион' },
  officialStatus: {
    uz: 'USCG va NOAA tomonidan «alohida xavfli zona» deb tan olinmagan',
    en: 'Not recognized as an official hazard zone by USCG or NOAA',
    ru: 'Не признана особой опасной зоной USCG и NOAA'
  },
  pointsLabel: { uz: 'Mayami — Bermud — Puerto-Riko', en: 'Miami — Bermuda — Puerto Rico', ru: 'Майами — Бермуды — Пуэрто-Рико' },
  shortDesc: {
    uz: 'Mayami, Bermud orollari va Puerto-Riko oralig‘idagi okean hududi — kuchli Golfstrim oqimi, 8 376 m chuqurlikdagi Puerto-Riko cho‘kmasi va noyob Sargasso dengizi ekotizimi.',
    en: 'A North Atlantic ocean region spanning Miami, Bermuda, and Puerto Rico shaped by the Gulf Stream, the 8,376 m Puerto Rico Trench, and the Sargasso Sea.',
    ru: 'Океанический район между Майами, Бермудами и Пуэрто-Рико, известный Гольфстримом, жёлобом Пуэрто-Рико (8 376 м) и Саргассовым морем.'
  },
  geography: {
    gulfStream: {
      uz: 'Golfstrim oqimi hududning g‘arbiy chegarasidan soatiga 9 km gacha (2,5 m/s) tezlikda oqadi. U iliq tropik suvni shimolga olib chiqib, qisqa muddatda keskin ob-havo o‘zgarishlari va kuchli qarshi to‘lqinlarni keltirib chiqaradi; cho‘kkan kemalar qoldiqlarini esa bir necha soat ichida yuzlab kilometrga oqizib ketadi.',
      en: 'The Gulf Stream races along the western edge at up to 9 km/h (2.5 m/s), driving abrupt squalls, steep cross-seas, and rapidly dispersing floating debris hundreds of kilometers away.',
      ru: 'Течение Гольфстрим движется вдоль западного края со скоростью до 9 км/ч, провоцируя резкие шквалы и унося обломки на сотни километров за считанные часы.'
    },
    trench: {
      uz: 'Puerto-Riko shimolida joylashgan Puerto-Riko cho‘kmasi Atlantika okeanining eng chuqur nuqtasi — Miluoki chuqurligini (8 376 m) o‘z ichiga oladi. Bermud orollari atrofida esa suv yuzasiga yaqin o‘tkir marjon riflari qadimgi kemalar uchun jiddiy to‘siq bo‘lgan.',
      en: 'North of Puerto Rico lies the Puerto Rico Trench, plunging 8,376 m at the Milwaukee Deep — the Atlantic’s deepest point. Around Bermuda, shallow coral reefs have claimed hundreds of historic vessels.',
      ru: 'К северу от Пуэрто-Рико находится жёлоб Пуэрто-Рико глубиной до 8 376 м (впадина Милуоки), а вокруг Бермуд скрываются опасные для судов коралловые рифы.'
    },
    traffic: {
      uz: 'Bu hudud dunyodagi eng gavjum dengiz va havo yo‘nalishlaridan biridir: har kuni minglab savdo kemalari, kruiz laynerlari va samolyotlar AQSh, Karib dengizi hamda Yevropa o‘rtasida qatnaydi. Foiz hisobida halokatlar soni boshqa gavjum okean yo‘llaridan yuqori emas.',
      en: 'This corridor is one of the busiest shipping and aviation lanes on Earth, linking the Americas, the Caribbean, and Europe. Per capita incident rates match other heavily trafficked ocean zones.',
      ru: 'Это один из самых оживлённых морских и воздушных коридоров планеты. В процентном отношении число происшествий здесь не выше, чем в других загруженных районах океана.'
    }
  },
  biologySummary: {
    uz: 'Bermuda uchburchagi bilan tutashgan Sargasso dengizi — quruqlik qirg‘og‘iga ega bo‘lmagan dunyodagi yagona dengizdir. U to‘rtta ulkan okean oqimi halqasi bilan chegaralangan bo‘lib, sirtida suzuvchi oltinrang Sargassum suvo‘tlari “suzuvchi o‘rmon” hosil qiladi. Aynan shu yerda Yevropa va Amerika ilonbaliqlari minglab kilometr suzib kelib urchiydi.',
    en: 'Overlapping the region, the Sargasso Sea is Earth’s only sea without a land boundary, framed purely by ocean currents. Its floating mats of golden Sargassum seaweed form a pelagic oasis where European and American eels migrate thousands of kilometers to spawn.',
    ru: 'Саргассово море — единственное море Земли без сухопутных берегов, ограниченное четырьмя океанскими течениями. Его плавучие маты водорослей саргассума образуют живой оазис и служат нерестилищем для европейских и американских угрей.'
  },
  mythsVsFacts: [
    {
      myth: {
        uz: 'Kompaslar bu hududda g‘ayritabiiy ravishda buzilib, noto‘g‘ri yo‘nalish ko‘rsatadi.',
        en: 'Compasses malfunction mysteriously and spin uncontrollably in the Triangle.',
        ru: 'Компасы загадочно выходят из строя и начинают вращаться в Треугольнике.'
      },
      fact: {
        uz: 'Magnit qutbi geografik qutbdan farq qiladi (magnit og‘ishi). Tarixda bu hududdan agonic chiziq o‘tgan bo‘lib, tajribasiz navigatorlar tuzatish kiritmagani uchun yo‘ldan adashgan.',
        en: 'Compass needles point to magnetic north, not true north. Navigating across changing magnetic declination without correction caused historical heading errors.',
        ru: 'Стрелка указывает на магнитный, а не географический полюс. Неучтённое магнитное склонение часто приводило к ошибкам навигации в прошлом.'
      }
    },
    {
      myth: {
        uz: 'Bu yerda kemalar va samolyotlar boshqa joylarga qaraganda keskin ko‘p halokatga uchraydi.',
        en: 'Ships and aircraft disappear here at a far higher rate than anywhere else.',
        ru: 'Суда и самолёты исчезают здесь гораздо чаще, чем в других регионах океана.'
      },
      fact: {
        uz: 'WWF va Lloyd’s sug‘urta statistikasiga ko‘ra, Bermuda uchburchagi dunyodagi eng xavfli 10 ta dengiz hududi qatoriga ham kirmaydi; hodisalar soni ulkan qatnov hajmiga mutanosib.',
        en: 'Maritime insurance data (Lloyd’s of London) and WWF studies show the region is not even among the world’s 10 most dangerous shipping waters; totals simply reflect heavy traffic.',
        ru: 'По данным Lloyd’s и WWF, район даже не входит в десятку самых опасных вод мира; число инцидентов пропорционально огромному трафику.'
      }
    },
    {
      myth: {
        uz: 'G‘oyib bo‘lgan kemalardan hech qanday iz qolmasligi sirli kuchlar dalilidir.',
        en: 'The total absence of wreckage proves an unexplained supernatural phenomenon.',
        ru: 'Отсутствие обломков доказывает вмешательство необъяснимых сил.'
      },
      fact: {
        uz: 'Kuchli Golfstrim oqimi qoldiqlarni soatlar ichida uzoqqa oqizib ketadi, 6–8 km chuqurlikdagi okean tubidan kichik samolyot yoki kema qoldig‘ini topish esa texnik jihatdan o‘ta murakkab.',
        en: 'The swift Gulf Stream rapidly sweeps debris far away, while depths reaching 6–8 km make locating small wreckage extraordinarily difficult.',
        ru: 'Быстрый Гольфстрим мгновенно уносит обломки, а глубины 6–8 км делают поиск затонувших судов и самолётов крайне сложным.'
      }
    },
    {
      myth: {
        uz: 'Tubdan otilgan metan gazlari kemalarni bir zumda yutib yuboradi.',
        en: 'Giant underwater methane eruptions routinely swallow passing ships.',
        ru: 'Гигантские выбросы метана со дна регулярно поглощают проходящие суда.'
      },
      fact: {
        uz: 'Metan gidratlari suv zichligini pasaytirishi mumkinligi laboratoriya gipotezasi sifatida o‘rganilgan, ammo US Geological Survey so‘nggi 15 000 yilda bu hududda bunday yirik otilish kuzatilmaganini bildirgan.',
        en: 'While methane hydrates exist on the seafloor, the USGS confirms no large-scale gas releases capable of sinking ships have occurred in the region for ~15,000 years.',
        ru: 'Хотя метангидраты существуют, Геологическая служба США подтверждает отсутствие крупных выбросов в этом районе за последние ~15 000 лет.'
      }
    },
    {
      myth: {
        uz: 'Samolyotlar ochiq osmon ostida hech qanday sababsiz g‘oyib bo‘lgan.',
        en: 'Aircraft vanished in perfectly clear weather with no rational explanation.',
        ru: 'Самолёты исчезали в абсолютно ясную погоду без видимых причин.'
      },
      fact: {
        uz: 'Tadqiqotlar ko‘p holatlarda tropik dovullar, qisqa muddatli mikrobo‘ronlar, yoqilg‘i tugashi, texnik nosozlik va navigatsiya xatolari asosiy sabab bo‘lganini tasdiqlagan.',
        en: 'Official investigations point to sudden tropical squalls, fuel exhaustion, mechanical failure, and human navigation error as the actual causes.',
        ru: 'Расследования показали, что реальными причинами были внезапные шквалы, выработка топлива, технические отказы и ошибки экипажей.'
      }
    }
  ],
  timeline: [
    {
      year: '1881',
      title: { uz: 'Ellen Austin kemasi', en: 'SS Ellen Austin', ru: 'Шхуна «Эллен Остин»' },
      summary: {
        uz: 'Nyu-Yorkka ketayotgan kema Sargasso dengizida ekipaji yo‘q tashlandiq yelkanli kemani uchratgani haqida rivoyatlar tarqalgan.',
        en: 'A famous maritime tale claimed the schooner encountered an abandoned derelict ship in the Sargasso Sea.',
        ru: 'Известная морская легенда о встрече с покинутым судном-призраком в Саргассовом море.'
      },
      explanation: {
        uz: 'Tarixiy kema jurnallarida bunday sirli g‘oyib bo‘lish qayd etilmagan; voqea XX asr o‘rtalarida yozuvchilar tomonidan bo‘rttirib qayta hikoya qilingan.',
        en: 'Lloyd’s shipping records show no mysterious crew disappearance; the story was heavily embellished by 20th-century writers.',
        ru: 'Архивы Lloyd’s не подтверждают таинственного исчезновения экипажа; история была приукрашена авторами XX века.'
      }
    },
    {
      year: '1918',
      title: { uz: 'USS Cyclops harbiy transport kemasi', en: 'USS Cyclops (AC-4)', ru: 'Углевоз ВМС США «Циклоп»' },
      summary: {
        uz: '306 nafar ekipaj va marganets rudasi ortilgan yirik AQSh harbiy kemasi Barbadosdan Baltimorga ketayotib g‘oyib bo‘lgan.',
        en: 'A massive US Navy collier with 306 crew and manganese ore vanished en route from Barbados to Baltimore.',
        ru: 'Крупный американский транспорт с 306 моряками и грузом марганцевой руды пропал по пути из Барбадоса в Балтимор.'
      },
      explanation: {
        uz: 'Kema ortiqcha yuklangan, bitta dvigateli ishlamayotgan va konstruksiyasida zaiflik bo‘lgan (uning ikkita egizak kemasi ham keyinchalik bo‘ronlarda xuddi shunday cho‘kkan).',
        en: 'Severely overloaded with one engine disabled, it suffered structural failure in a storm — two sister ships of the same class later sank identically.',
        ru: 'Судно было перегружено, шло с неисправным двигателем и имело конструктивный дефект — два однотипных судна позже затонули так же.'
      }
    },
    {
      year: '1945',
      title: { uz: '19-reys (Flight 19) o‘quv eskadroni', en: 'Flight 19 Training Squadron', ru: 'Звено 19 (Flight 19)' },
      summary: {
        uz: 'Floridadan havoga ko‘tarilgan 5 ta TBM Avenger bombardimonchi samolyoti va ularni qidirishga chiqqan PBM Mariner gidrosamolyoti qaytib kelmagan.',
        en: 'Five US Navy TBM Avenger torpedo bombers on a training run and a rescue PBM Mariner flying boat were lost.',
        ru: 'Пять торпедоносцев TBM Avenger на учебном вылете и вылетевший на их поиски гидросамолёт PBM Mariner не вернулись на базу.'
      },
      explanation: {
        uz: 'Radio yozuvlariga ko‘ra, komandir kompas nosozligi sababli o‘zini Florida-Kiz ustida deb o‘ylab, eskadronni ochiq Atlantikaga boshlab ketgan va yoqilg‘i tugab tungi bo‘ronda qulagan. Qutqaruv samolyoti esa yonilg‘i bug‘i portlashidan halokatga uchragan (kema kuzatuvchilari portlashni ko‘rgan).',
        en: 'Radio transcripts show the flight leader became disoriented with a faulty compass, leading the squadron out to sea until fuel ran out in rough night weather. The rescue Mariner exploded mid-air from a known fuel-vapor defect.',
        ru: 'Радиопереговоры подтверждают потерю ориентировки командиром и полную выработку топлива над океаном в шторм; спасательный самолёт взорвался в воздухе из-за утечки паров топлива.'
      }
    },
    {
      year: '1948–1949',
      title: { uz: 'Star Tiger va Star Ariel laynerlari', en: 'BSAA Star Tiger & Star Ariel', ru: 'Авиалайнеры Star Tiger и Star Ariel' },
      summary: {
        uz: 'Britaniya Janubiy Amerika aviakompaniyasining ikki Avro Tudor IV yo‘lovchi samolyoti Bermud yo‘nalishida aloqadan uzilgan.',
        en: 'Two BSAA Avro Tudor IV airliners disappeared on flights to and from Bermuda within a year.',
        ru: 'Два пассажирских самолёта Avro Tudor IV исчезли на маршрутах через Бермуды с разницей в год.'
      },
      explanation: {
        uz: 'Avro Tudor IV modeli isitish tizimidagi yonilg‘i sizishi, ishonchsiz aloqa va yuqori balandlikda boshqaruv nuqsonlari sababli keyinchalik yo‘lovchi parvozlaridan butunlay olib tashlangan.',
        en: 'The Avro Tudor IV had serious design flaws including cabin heater fuel-leak hazards and radio reliability issues, leading to its grounding from passenger service.',
        ru: 'Модель Avro Tudor IV имела серьёзные конструктивные дефекты системы обогрева и радиосвязи, из-за чего её сняли с пассажирских линий.'
      }
    },
    {
      year: '1963',
      title: { uz: 'SS Marine Sulphur Queen tankeri', en: 'SS Marine Sulphur Queen', ru: 'Танкер SS Marine Sulphur Queen' },
      summary: {
        uz: '15 000 tonna eritilgan oltingugurt tashuvchi kema Florida bo‘g‘ozi yaqinida 39 kishi bilan g‘oyib bo‘lgan.',
        en: 'A converted T2 tanker carrying 15,000 tons of molten sulfur vanished near the Florida Straits with 39 crew.',
        ru: 'Танкер с 15 000 тонн расплавленной серы пропал во Флоридском проливе с экипажем из 39 человек.'
      },
      explanation: {
        uz: 'AQSh Sohil qo‘riqlash xizmati kemaning korpusida jiddiy yoriqlar, past barqarorlik va oltingugurt yong‘inlari bo‘lganini aniqlab, uni “dengizga yaroqsiz” deb topgan.',
        en: 'The US Coast Guard investigation found severe hull corrosion, instability from conversion, and recurring sulfur fires, ruling the vessel unseaworthy.',
        ru: 'Береговая охрана США выявила критическую коррозию корпуса, плохую остойчивость и частые возгорания серы, признав судно непригодным к плаванию.'
      }
    }
  ],
  hotspots: [
    {
      id: 'bt-hs-1',
      type: 'geography',
      position: [3.2, 0.2, -3.2],
      name: { uz: 'Bermud orollari va marjon riflari', en: 'Bermuda & Coral Reefs', ru: 'Бермудские острова и рифы' },
      subtitle: {
        uz: 'Shimoli-sharqiy cho‘qqi — suv ostidagi vulqon tog‘i ustida o‘sgan marjon orollari va 300 dan ortiq cho‘kkan kema.',
        en: 'Northeastern vertex — coral islands atop an extinct seamount ringed by treacherous reefs.',
        ru: 'Северо-восточная вершина — коралловые острова на подводном вулкане, окружённые рифами.'
      },
      description: {
        uz: 'Dunyoning eng shimoliy marjon rifi tizimi Golfstrim iliq suvlari tufayli shakllangan va asrlar davomida kemalar uchun tabiiy tuzoq bo‘lgan.',
        en: 'Sustained by warm Gulf Stream waters, Bermuda forms the northernmost coral reef system on Earth.',
        ru: 'Самая северная система коралловых рифов планеты, существующая благодаря тёплому Гольфстриму.'
      }
    },
    {
      id: 'bt-hs-2',
      type: 'geography',
      position: [1.6, -1.3, 3.6],
      name: { uz: 'Puerto-Riko cho‘kmasi (8 376 m)', en: 'Puerto Rico Trench (8,376 m)', ru: 'Жёлоб Пуэрто-Рико (8 376 м)' },
      subtitle: {
        uz: 'Atlantika okeanining eng chuqur botig‘i — “Suv osti kesmasi” rejimida uning keskin tubini ko‘ring.',
        en: 'The Atlantic’s deepest abyss — toggle Bathymetry X-Ray mode to inspect the dramatic seafloor drop.',
        ru: 'Глубочайшая впадина Атлантики — включите режим «Подводный срез», чтобы увидеть рельеф дна.'
      },
      description: {
        uz: 'Karib va Shimoliy Amerika tektonik plitalari chegarasida joylashgan bu cho‘kma kuchli bosim va mutlaq zulmat olamidir.',
        en: 'Formed along the boundary of the Caribbean and North American plates, plunging into hadal darkness.',
        ru: 'Образован на стыке Карибской и Северо-Американской плит в зоне экстремального давления.'
      }
    },
    {
      id: 'bt-hs-3',
      type: 'biology',
      position: [1.4, 0.2, -0.4],
      name: { uz: 'Sargasso dengizi markazi', en: 'Heart of the Sargasso Sea', ru: 'Центр Саргассова моря' },
      subtitle: {
        uz: 'Dunyodagi yagona qirg‘oqsiz dengiz — suzuvchi oltinrang suvo‘tlar va ilonbaliqlar beshigi.',
        en: 'Earth’s only sea without land shores — a floating Sargassum ecosystem and eel nursery.',
        ru: 'Единственное море без берегов — плавучие джунгли саргассума и нерестилище угрей.'
      },
      description: {
        uz: 'Suzuvchi Sargassum natans suvo‘tlari yosh dengiz toshbaqalari va sargassum baliqlari uchun ochiq okeanda boshpana yaratadi.',
        en: 'Drifting Sargassum mats shelter juvenile loggerhead turtles, sargassum fish, and migrating eels.',
        ru: 'Плавающие водоросли дают укрытие молодым черепахам, саргассовым рыбам и личинкам угрей.'
      }
    },
    {
      id: 'bt-hs-4',
      type: 'geography',
      position: [-2.6, 0.2, -1.2],
      name: { uz: 'Golfstrim iliq oqimi', en: 'Gulf Stream Current', ru: 'Течение Гольфстрим' },
      subtitle: {
        uz: 'Soatiga 9 km gacha tezlikda shimoli-sharqqa oquvchi qudratli issiq okean “daryosi”.',
        en: 'A powerful warm ocean river sweeping northeast at up to 9 km/h.',
        ru: 'Мощная тёплая океанская река, несущаяся на северо-восток со скоростью до 9 км/ч.'
      },
      description: {
        uz: 'Iliq oqim va sovuq atmosfera havosi to‘qnashgan joyda tez-tez keskin bo‘ronlar va baland to‘lqinlar yuzaga keladi.',
        en: 'Warm surface water meeting cool air masses frequently triggers rapid storm intensification.',
        ru: 'Столкновение тёплых вод с холодным воздухом часто порождает внезапные штормы.'
      }
    },
    {
      id: 'bt-hs-5',
      type: 'geography',
      position: [-3.8, 0.2, 0.9],
      name: { uz: 'Mayami va Florida bo‘g‘ozi', en: 'Miami & Florida Straits', ru: 'Майами и Флоридский пролив' },
      subtitle: {
        uz: 'Uchburchakning g‘arbiy nuqtasi — dunyodagi eng serqatnov kema va avia yo‘laklaridan biri.',
        en: 'Western vertex — one of the busiest maritime and aviation crossroads on the planet.',
        ru: 'Западная вершина — один из самых загруженных морских и воздушных узлов мира.'
      },
      description: {
        uz: 'Florida va Bagama orollari orasidagi tor bo‘g‘ozda sayoz ohaktosh bankalari va kuchli oqimlar mavjud.',
        en: 'Shallow limestone banks and rapid currents thread between southern Florida and the Bahamas.',
        ru: 'Мелководные известняковые банки и сильные течения между Флоридой и Багамами.'
      }
    },
    {
      id: 'bt-hs-6',
      type: 'history',
      position: [-1.4, 0.2, 1.5],
      name: { uz: '19-reys (Flight 19) hududi', en: 'Flight 19 Corridor (1945)', ru: 'Зона Звена 19 (1945)' },
      subtitle: {
        uz: '1945-yil dekabrda navigatsiya xatosi va tungi bo‘ron tufayli yo‘qolgan mashhur o‘quv eskadroni hududi.',
        en: 'Site of the 1945 Navy training flight lost after compass disorientation and fuel exhaustion.',
        ru: 'Район исчезновения учебного звена ВМС США в 1945 году из-за ошибки навигации и шторма.'
      },
      description: {
        uz: 'Aynan shu voqea keyinchalik “Bermuda uchburchagi” haqidagi zamonaviy adabiyot va afsonalarning paydo bo‘lishiga turtki bergan.',
        en: 'This single 1945 incident sparked much of the modern popular mythology surrounding the region.',
        ru: 'Именно этот инцидент дал толчок популярной мифологии о Бермудском треугольнике.'
      }
    }
  ],
  species: [
    {
      id: 'european-eel',
      name: { uz: 'Yevropa ilonbalig‘i', en: 'European Eel', ru: 'Европейский угорь' },
      scientificName: 'Anguilla anguilla',
      category: 'marine',
      endemic: false,
      iucn: 'CR',
      image: '',
      habitat: { uz: 'Sargasso dengizida urchiydi, Yevropa daryolarida ulg‘ayadi', en: 'Spawns in the Sargasso Sea; matures in European rivers', ru: 'Нерестится в Саргассовом море, растёт в реках Европы' },
      diet: { uz: 'Mayda baliqlar, qisqichbaqasimonlar va suv hasharotlari', en: 'Small fish, crustaceans, and aquatic invertebrates', ru: 'Мелкая рыба, ракообразные и беспозвоночные' },
      sizeWeight: { uz: 'Uzunligi 60–100 sm · 1–3 kg', en: 'Length 60–100 cm · 1–3 kg', ru: 'Длина 60–100 см · 1–3 кг' },
      lifespan: { uz: '15–20 yil', en: '15–20 years', ru: '15–20 лет' },
      population: { uz: 'Keskin kamaygan — Yo‘qolib ketish arafasida (CR)', en: 'Severely depleted — Critically Endangered (CR)', ru: 'Критически сокращается (CR)' },
      threats: { uz: 'Daryo to‘g‘onlari, noqonuniy ov va okean oqimlari o‘zgarishi', en: 'River dams blocking migration, illegal trafficking, and ocean shifts', ru: 'Плотины на реках, браконьерство и изменение течений' },
      facts: [
        { uz: 'Urchish uchun Yevropadan Sargasso dengizigacha 6 000 km dan ortiq masofani suzib o‘tadi.', en: 'Migrates over 6,000 km from Europe to the Sargasso Sea to spawn once and die.', ru: 'Преодолевает более 6 000 км из Европы в Саргассово море ради единственного нереста.' },
        { uz: 'Shaffof lichinkalari (“leptotsefal”) Golfstrim oqimi bilan 2–3 yil davomida Yevropaga qaytadi.', en: 'Leaf-shaped transparent larvae ride the Gulf Stream back to Europe over 2–3 years.', ru: 'Прозрачные личинки дрейфуют с Гольфстримом обратно к берегам Европы 2–3 года.' },
        { uz: 'Nam o‘tloqlar orqali qisqa masofada quruqlikdan ham o‘ta oladi.', en: 'Can absorb oxygen through its skin to cross damp ground between waterways.', ru: 'Способен переползать по влажной траве между водоёмами.' }
      ]
    },
    {
      id: 'loggerhead-turtle',
      name: { uz: 'Karetta dengiz toshbaqasi', en: 'Loggerhead Sea Turtle', ru: 'Логгерхед (Головастая черепаха)' },
      scientificName: 'Caretta caretta',
      category: 'reptile',
      endemic: false,
      iucn: 'VU',
      image: '',
      habitat: { uz: 'Yosh davrida Sargasso suvo‘tlari orasida, yetuk davrida qirg‘oq shelfida', en: 'Sargassum mats as juveniles; coastal shelves as adults', ru: 'Саргассовы водоросли в юности, прибрежные шельфы во взрослом возрасте' },
      diet: { uz: 'Kuchli jag‘lari bilan mollyuskalar, qisqichbaqalar va dengiz tipratikanlarini chaqadi', en: 'Crushes hard-shelled mollusks, crabs, and sea urchins', ru: 'Мощными челюстями дробит раковины моллюсков и крабов' },
      sizeWeight: { uz: 'Qalqoni 85–105 sm · 100–160 kg', en: 'Carapace 85–105 cm · 100–160 kg', ru: 'Панцирь 85–105 см · 100–160 кг' },
      lifespan: { uz: '50–70 yil', en: '50–70 years', ru: '50–70 лет' },
      population: { uz: 'Zaif (VU), Florida plyajlari eng yirik uya hududi', en: 'Vulnerable (VU); Florida beaches host major nesting colonies', ru: 'Уязвимый вид (VU); пляжи Флориды — важнейшее место кладки' },
      threats: { uz: 'Baliq to‘rlari, plastik va qirg‘oq chiroqlari', en: 'Fishing bycatch, marine plastics, and coastal light pollution', ru: 'Рыболовные сети, пластик и световое загрязнение пляжей' },
      facts: [
        { uz: 'Yangi tug‘ilgan bolalari “yo‘qolgan yillar”ni Sargasso dengizining suzuvchi suvo‘tlari ichida yashirinib o‘tkazadi.', en: 'Hatchlings spend their “lost years” hidden inside warm floating Sargassum mats.', ru: 'Детёныши проводят первые годы жизни, прячась среди плавучих саргассумов.' },
        { uz: 'Yer magnit maydonini sezib, minglab kilometr masofada aniq yo‘nalish oladi.', en: 'Senses Earth’s geomagnetic field to navigate trans-Atlantic loops.', ru: 'Ориентируется в океане по магнитному полю Земли.' },
        { uz: 'Qalqoni ustida 100 dan ortiq mayda dengiz organizmlari yashashi mumkin.', en: 'Its shell acts as a mobile reef hosting over 100 epibiont species.', ru: 'На её панцире обитает более 100 видов мелких морских организмов.' }
      ]
    },
    {
      id: 'bermuda-petrel',
      name: { uz: 'Bermud petreli (Cahow)', en: 'Bermuda Petrel (Cahow)', ru: 'Бермудский тайфунник (Кахоу)' },
      scientificName: 'Pterodroma cahow',
      category: 'bird',
      endemic: true,
      iucn: 'EN',
      image: '',
      habitat: { uz: 'Faqat Bermud orollarining toshloq orolchalari va ochiq Atlantika', en: 'Rocky islets of Bermuda and open North Atlantic waters', ru: 'Скалистые островки Бермуд и открытая Атлантика' },
      diet: { uz: 'Kichik kalmarlar, chuqur suv baliqlari va krevetkalar', en: 'Small squid, bioluminescent lanternfish, and shrimp', ru: 'Мелкие кальмары, светящиеся рыбы и креветки' },
      sizeWeight: { uz: 'Qanot kengligi 88–90 sm · 250–350 g', en: 'Wingspan 88–90 cm · 250–350 g', ru: 'Размах крыльев 88–90 см · 250–350 г' },
      lifespan: { uz: '30–40 yil', en: '30–40 years', ru: '30–40 лет' },
      population: { uz: 'Atigi ~165 juft (qayta tiklanayotgan noyob endemik)', en: 'Roughly 165 breeding pairs — a conservation Lazarus species', ru: 'Около 165 гнездящихся пар — спасённый эндемик' },
      threats: { uz: 'Dovullar, dengiz sathining ko‘tarilishi va chetdan kirgan yirtqichlar', en: 'Hurricanes, rising sea levels eroding burrows, and invasive predators', ru: 'Ураганы, подъём уровня моря и инвазивные хищники' },
      facts: [
        { uz: '300 yil davomida qirilib ketgan deb hisoblangan va 1951-yilda qayta topilgan (“Lazarus turi”).', en: 'Presumed extinct for 300 years until 18 pairs were rediscovered in 1951.', ru: 'Считался вымершим 300 лет, пока в 1951 году не нашли 18 пар.' },
        { uz: 'Bermud orollarining milliy qushi va qat’iy endemigi.', en: 'The national bird and strict endemic symbol of Bermuda.', ru: 'Национальная птица и строгий эндемик Бермудских островов.' },
        { uz: 'Tunda o‘ziga xos “ka-xau” tovushi chiqargani uchun shunday nomlangan.', en: 'Named “Cahow” for its eerie nocturnal calls over rocky shores.', ru: 'Название «кахоу» получил за характерный ночной крик.' }
      ]
    },
    {
      id: 'sargassum-fish',
      name: { uz: 'Sargassum balig‘i', en: 'Sargassum Fish', ru: 'Саргассовый морской клоун' },
      scientificName: 'Histrio histrio',
      category: 'marine',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Sargasso dengizidagi suzuvchi Sargassum suvo‘tlari ichida', en: 'Exclusively inside floating Sargassum seaweed mats', ru: 'Исключительно среди плавучих водорослей Саргассова моря' },
      diet: { uz: 'Mayda baliqlar va krevetkalar (pistirma yirtqich)', en: 'Ambush predator of small fish and shrimp', ru: 'Засадный хищник: мелкие рыбы и креветки' },
      sizeWeight: { uz: 'Uzunligi 12–20 sm · 100–250 g', en: 'Length 12–20 cm · 100–250 g', ru: 'Длина 12–20 см · 100–250 г' },
      lifespan: { uz: '3–5 yil', en: '3–5 years', ru: '3–5 лет' },
      population: { uz: 'Barqaror (LC)', en: 'Stable (LC)', ru: 'Стабильная (LC)' },
      threats: { uz: 'Dengiz plastik ifloslanishi', en: 'Marine plastic debris tangled in seaweed mats', ru: 'Загрязнение океана пластиком' },
      facts: [
        { uz: 'Bargsimon teri o‘simtalari uni suvo‘tdan mutlaqo ajratib bo‘lmaydigan darajada niqoblaydi.', en: 'Leaf-like skin flaps camouflage it seamlessly among golden seaweed.', ru: 'Кожные выросты делают его абсолютно невидимым среди водорослей.' },
        { uz: 'Ko‘krak suzgichlari “qo‘l”ga o‘xshab, suvo‘t shoxlariga tirmashib yuradi.', en: 'Prehensile pectoral fins let it literally climb through floating kelp.', ru: 'Цепкие плавники позволяют ему ползать по ветвям водорослей.' },
        { uz: 'O‘ljasini 6 millisekund ichida so‘rib yutib yuboradi.', en: 'Strikes and engulfs prey in as little as 6 milliseconds.', ru: 'Заглатывает добычу за 6 миллисекунд.' }
      ]
    },
    {
      id: 'giant-squid',
      name: { uz: 'Ulkan kalmar', en: 'Giant Squid', ru: 'Гигантский кальмар' },
      scientificName: 'Architeuthis dux',
      category: 'marine',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Atlantikaning 300–1 000 m chuqurlikdagi qorong‘i suvlari', en: 'Deep twilight waters (300–1,000 m) across the Atlantic', ru: 'Глубоководная зона Атлантики (300–1 000 м)' },
      diet: { uz: 'Chuqur suv baliqlari va boshqa kalmarlar', en: 'Deep-sea fish and smaller squid species', ru: 'Глубоководные рыбы и другие кальмары' },
      sizeWeight: { uz: 'Uzunligi 10–13 m · 200–275 kg', en: 'Length 10–13 m · 200–275 kg', ru: 'Длина 10–13 м · 200–275 кг' },
      lifespan: { uz: 'Taxminan 5 yil', en: 'Estimated ~5 years', ru: 'Около 5 лет' },
      population: { uz: 'Keng tarqalgan, kam o‘rganilgan chuqur suv turi', en: 'Widespread yet rarely observed deep-ocean cephalopod', ru: 'Широко распространён, но редко наблюдаем' },
      threats: { uz: 'Chuqur suv trol ovlari va okean shovqini', en: 'Deep-sea trawling and acoustic disturbance', ru: 'Глубоководный промысел и шумовое загрязнение' },
      facts: [
        { uz: 'Ko‘zlarining diametri 25–27 sm ga yetadi — hayvonot olamidagi eng katta ko‘zlardan biri.', en: 'Eyes reach 25–27 cm across — the size of dinner plates to detect faint bioluminescence.', ru: 'Диаметр глаз достигает 25–27 см, что позволяет видеть в глубоководном мраке.' },
        { uz: 'Qadimgi “Kraken” dengiz afsonalarining haqiqiy biologik manbai hisoblanadi.', en: 'Inspired centuries of maritime legends about the mythical Kraken.', ru: 'Послужил реальным прообразом легенд о морском чудовище Кракене.' },
        { uz: 'Uchta yuragi va mis asosidagi ko‘k qoni bor.', en: 'Possesses three hearts and copper-based blue blood.', ru: 'Имеет три сердца и голубую кровь на основе меди.' }
      ]
    },
    {
      id: 'sargassum-weed',
      name: { uz: 'Sargassum suvo‘ti', en: 'Floating Sargassum', ru: 'Саргассум плавающий' },
      scientificName: 'Sargassum natans',
      category: 'plant',
      endemic: false,
      iucn: 'LC',
      image: '',
      habitat: { uz: 'Sargasso dengizi va Shimoliy Atlantika yuzasi', en: 'Surface waters of the Sargasso Sea and North Atlantic', ru: 'Поверхностные воды Саргассова моря и Атлантики' },
      diet: { uz: 'Fotosintez; kislorod pufakchalari yordamida suv yuzida suzadi', en: 'Photosynthetic; gas-filled bladders keep fronds afloat', ru: 'Фотосинтез; удерживается на поверхности газовыми пузырьками' },
      sizeWeight: { uz: 'O‘nlab metrli suzuvchi gilamlar hosil qiladi', en: 'Forms drifting golden mats spanning dozens of meters', ru: 'Образует дрейфующие ковры длиной в десятки метров' },
      lifespan: { uz: 'Uzluksiz vegetativ bo‘linish orqali ko‘payadi', en: 'Reproduces continuously via vegetative fragmentation', ru: 'Размножается непрерывным вегетативным делением' },
      population: { uz: 'Mo‘l, ekotizim poydevori', en: 'Abundant foundational habitat', ru: 'Обилен, основа экосистемы' },
      threats: { uz: 'Okean ifloslanishi va oqimlar harorati o‘zgarishi', en: 'Surface oil, plastics, and shifting ocean currents', ru: 'Загрязнение поверхности океана и сдвиг течений' },
      facts: [
        { uz: 'Boshqa ko‘p suvo‘tlardan farqli ravishda tubga yopishmay, butun umrini ochiq okeanda suzib o‘tkazadi.', en: 'Spends its entire life cycle floating freely without ever attaching to the seafloor.', ru: 'Никогда не прикрепляется ко дну, всю жизнь дрейфуя в открытом океане.' },
        { uz: 'Portugal dengizchilari uning gaz pufakchalarini mayda uzum (“salgaço”) ga o‘xshatib nomlagan.', en: 'Named by Portuguese sailors who compared its air bladders to tiny grapes (salgaço).', ru: 'Португальские моряки назвали его так за пузырьки, похожие на мелкий виноград.' },
        { uz: '100 dan ortiq baliq, qisqichbaqa va toshbaqa turlari uchun “suzuvchi bog‘” vazifasini o‘taydi.', en: 'Provides vital nursery shelter for over 100 marine species.', ru: 'Служит «плавучим островом» для более чем 100 морских видов.' }
      ]
    }
  ],
  quiz: [
    {
      question: { uz: 'Bermuda uchburchagining uchta shartli cho‘qqisi qaysilar?', en: 'Which three points form the vertices of the Bermuda Triangle?', ru: 'Какие три точки образуют вершины Бермудского треугольника?' },
      options: { uz: ['Mayami, Bermud, Puerto-Riko', 'Nyu-York, Kuba, Islandiya', 'Lissabon, Azor, Madagaskar', 'Mayami, Gavayi, Panama'], en: ['Miami, Bermuda, Puerto Rico', 'New York, Cuba, Iceland', 'Lisbon, Azores, Madagascar', 'Miami, Hawaii, Panama'], ru: ['Майами, Бермуды, Пуэрто-Рико', 'Нью-Йорк, Куба, Исландия', 'Лиссабон, Азоры, Мадагаскар', 'Майами, Гавайи, Панама'] },
      correctIndex: 0,
      explanation: { uz: 'An’anaviy chegaralar Mayami (Florida), Bermud orollari va Puerto-Rikoni tutashtiradi.', en: 'The conventional region links Miami, Bermuda, and Puerto Rico.', ru: 'Условные границы соединяют Майами, Бермудские острова и Пуэрто-Рико.' }
    },
    {
      question: { uz: 'Atlantika okeanining eng chuqur nuqtasi qayerda joylashgan?', en: 'Where is the deepest point of the Atlantic Ocean located?', ru: 'Где расположена глубочайшая точка Атлантического океана?' },
      options: { uz: ['Mariana cho‘kmasi', 'Puerto-Riko cho‘kmasi (~8 376 m)', 'Sargasso shelfida', 'Florida bo‘g‘ozida'], en: ['Mariana Trench', 'Puerto Rico Trench (~8,376 m)', 'Sargasso Shelf', 'Florida Straits'], ru: ['Марианская впадина', 'Жёлоб Пуэрто-Рико (~8 376 м)', 'Саргассов шельф', 'Флоридский пролив'] },
      correctIndex: 1,
      explanation: { uz: 'Puerto-Riko cho‘kmasidagi Miluoki chuqurligi 8 376 metrga yetadi.', en: 'The Milwaukee Deep in the Puerto Rico Trench reaches 8,376 meters.', ru: 'Впадина Милуоки в жёлобе Пуэрто-Рико достигает глубины 8 376 метров.' }
    },
    {
      question: { uz: 'USCG va NOAA Bermuda uchburchagini rasman qanday baholaydi?', en: 'How do USCG and NOAA officially classify the Bermuda Triangle?', ru: 'Как USCG и NOAA официально классифицируют Бермудский треугольник?' },
      options: { uz: ['Yopiq harbiy zona', 'Alohida xavfli zona deb tan olinmagan', 'Magnit anomaliya qo‘riqxonasi', 'Kema qatnovi taqiqlangan'], en: ['Restricted military zone', 'Not recognized as a special hazard zone', 'Magnetic anomaly reserve', 'Closed to shipping'], ru: ['Закрытая военная зона', 'Не признана особой опасной зоной', 'Заповедник магнитных аномалий', 'Закрыта для судоходства'] },
      correctIndex: 1,
      explanation: { uz: 'Rasmiy dengiz agentliklari bu hududda statistika bo‘yicha ortiqcha xavf yo‘qligini ta’kidlaydi.', en: 'Both agencies confirm incident rates are no higher than other busy ocean corridors.', ru: 'Официальные ведомства подтверждают, что статистика инцидентов не превышает норму.' }
    },
    {
      question: { uz: 'Quruqlik qirg‘og‘iga ega bo‘lmagan dunyodagi yagona dengiz qaysi?', en: 'Which is the only sea on Earth with no land boundaries?', ru: 'Какое единственное море на Земле не имеет сухопутных берегов?' },
      options: { uz: ['Karib dengizi', 'Sargasso dengizi', 'Qizil dengiz', 'O‘rta yer dengizi'], en: ['Caribbean Sea', 'Sargasso Sea', 'Red Sea', 'Mediterranean Sea'], ru: ['Карибское море', 'Саргассово море', 'Красное море', 'Средиземное море'] },
      correctIndex: 1,
      explanation: { uz: 'Sargasso dengizi faqat to‘rtta okean oqimi bilan chegaralangan.', en: 'The Sargasso Sea is bounded exclusively by four Atlantic ocean currents.', ru: 'Саргассово море ограничено исключительно четырьмя океанскими течениями.' }
    },
    {
      question: { uz: 'Yevropa ilonbalig‘i (Anguilla anguilla) urchish uchun qayerga suzib boradi?', en: 'Where does the European eel migrate to spawn?', ru: 'Куда мигрирует на нерест европейский угорь?' },
      options: { uz: ['Sargasso dengiziga', 'Boltiq dengiziga', 'Hind okeaniga', 'Bering dengiziga'], en: ['Sargasso Sea', 'Baltic Sea', 'Indian Ocean', 'Bering Sea'], ru: ['В Саргассово море', 'В Балтийское море', 'В Индийский океан', 'В Берингово море'] },
      correctIndex: 0,
      explanation: { uz: 'Yevropa ilonbaliqlari 6 000 km dan ortiq masofani bosib Sargasso dengizida tuxum qo‘yadi.', en: 'European eels travel over 6,000 km to spawn in the Sargasso Sea.', ru: 'Европейские угри преодолевают более 6 000 км до Саргассова моря.' }
    },
    {
      question: { uz: '300 yil yo‘qolgan deb hisoblanib, 1951-yilda qayta topilgan Bermud endemigi qaysi?', en: 'Which endemic Bermudian bird was rediscovered in 1951 after 300 years?', ru: 'Какая эндемичная птица Бермуд была заново открыта в 1951 году спустя 300 лет?' },
      options: { uz: ['Atlantika tupigi', 'Bermud petreli (Cahow)', 'Misr kalxati', 'Oq boyo‘g‘li'], en: ['Atlantic puffin', 'Bermuda petrel (Cahow)', 'Egyptian vulture', 'Snowy owl'], ru: ['Атлантический тупик', 'Бермудский тайфунник (Кахоу)', 'Стервятник', 'Белая сова'] },
      correctIndex: 1,
      explanation: { uz: 'Bermud petreli (Pterodroma cahow) dunyodagi eng mashhur “Lazarus” turlaridan biridir.', en: 'The Bermuda petrel (Cahow) survived on tiny rocky islets and is recovering under protection.', ru: 'Бермудский тайфунник (кахоу) выжил на крошечных скалах и сегодня охраняется.' }
    },
    {
      question: { uz: '1945-yilgi 19-reys (Flight 19) halokatining asosiy ilmiy sababi nima?', en: 'What was the primary cause of the 1945 Flight 19 disappearance?', ru: 'Какова основная научная причина гибели Звена 19 в 1945 году?' },
      options: { uz: ['Kompas nosozligi, adashish va yoqilg‘i tugashi', 'Metan otilishi', 'Vulqon otilishi', 'Aysberg bilan to‘qnashuv'], en: ['Compass disorientation and fuel exhaustion in a storm', 'Methane eruption', 'Volcanic ash', 'Iceberg collision'], ru: ['Потеря ориентировки и выработка топлива в шторм', 'Выброс метана', 'Извержение вулкана', 'Айсберг'] },
      correctIndex: 0,
      explanation: { uz: 'Radio yozuvlari komandirning adashib ochiq okeanga chiqib ketganini ko‘rsatadi.', en: 'Navy radio logs confirm disorientation leading to fuel exhaustion at night.', ru: 'Радиозаписи ВМС подтверждают потерю ориентировки и нехватку топлива.' }
    },
    {
      question: { uz: 'Golfstrim oqimi hududda qanday ta’sir ko‘rsatadi?', en: 'How does the Gulf Stream affect the Bermuda Triangle region?', ru: 'Какое влияние оказывает Гольфстрим на этот регион?' },
      options: { uz: ['Suvni muzlatib qo‘yadi', 'Soatiga 9 km tezlikda oqib, qoldiqlarni tez oqizadi va ob-havoni keskinlashtiradi', 'To‘lqinlarni butunlay to‘xtatadi', 'Faqat tubda oqadi'], en: ['Freezes the surface', 'Flows up to 9 km/h, rapidly dispersing debris and fueling squalls', 'Eliminates waves', 'Flows only on the seabed'], ru: ['Замораживает воду', 'Движется до 9 км/ч, унося обломки и усиливая шквалы', 'Полностью гасит волны', 'Течёт только по дну'] },
      correctIndex: 1,
      explanation: { uz: 'Tezkor Golfstrim oqimi qoldiqlarni tez tarqatadi va mahalliy bo‘ronlarni kuchaytiradi.', en: 'The swift current rapidly sweeps away floating wreckage and triggers sudden squalls.', ru: 'Быстрое течение быстро уносит обломки и способствует внезапным штормам.' }
    },
    {
      question: { uz: 'Ulkan kalmarning ko‘zlari diametri qanchaga yetadi?', en: 'How wide can a giant squid’s eyes grow?', ru: 'Какого диаметра достигают глаза гигантского кальмара?' },
      options: { uz: ['2–3 sm', '25–27 sm', '1 metr', '5 sm'], en: ['2–3 cm', '25–27 cm', '1 meter', '5 cm'], ru: ['2–3 см', '25–27 см', '1 метр', '5 см'] },
      correctIndex: 1,
      explanation: { uz: '25–27 sm lik ko‘zlar chuqur zulmatda kuchsiz biolyuminessensiyani ko‘rishga yordam beradi.', en: 'Dinner-plate-sized eyes detect faint bioluminescence in deep ocean darkness.', ru: 'Глаза диаметром 25–27 см улавливают слабую биолюминесценцию в темноте.' }
    },
    {
      question: { uz: 'USGS ma’lumotiga ko‘ra, hududda so‘nggi 15 000 yilda yirik metan otilishi bo‘lganmi?', en: 'According to the USGS, have major ship-sinking methane eruptions occurred here in the past 15,000 years?', ru: 'По данным USGS, происходили ли здесь крупные выбросы метана за последние 15 000 лет?' },
      options: { uz: ['Ha, har yili', 'Yo‘q, bunday otilish qayd etilmagan', 'Faqat 1945-yilda', 'Har oy'], en: ['Yes, every year', 'No, none have occurred', 'Only in 1945', 'Monthly'], ru: ['Да, ежегодно', 'Нет, подобных выбросов не зафиксировано', 'Только в 1945 году', 'Ежемесячно'] },
      correctIndex: 1,
      explanation: { uz: 'USGS metan gidratlari mavjudligini, ammo so‘nggi 15 000 yilda yirik otilish bo‘lmaganini tasdiqlagan.', en: 'The USGS confirms no massive methane releases have occurred in ~15,000 years.', ru: 'USGS подтверждает отсутствие масштабных выбросов метана в этом районе.' }
    }
  ]
};
