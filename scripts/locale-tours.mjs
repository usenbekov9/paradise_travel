const t = (en, ru, kg) => ({ en, ru, kg });
const arr = (en, ru, kg) => ({ en, ru, kg });

export const tourItems = {
  '1': {
    title: t('Issyk-Kul Lake Paradise', 'Рай на озере Иссык-Куль', 'Ысык-Көлдөгү бейиш'),
    description: t(
      "Experience the crystal-clear waters of the world's second-largest alpine lake. This 5-day tour includes beach relaxation, local cuisine, eagle hunting demonstrations, and visits to ancient petroglyphs along the northern shore.",
      'Насладитесь кристально чистыми водами второго по величине высокогорного озера в мире. Пятидневный тур включает отдых на пляже, дегустацию местной кухни, демонстрации беркутничьей охоты и посещение древних петроглифов на северном берегу.',
      'Дүйнөдөгү экинчи чоң тоо көлүнүн таза суусына ырахат алыңыз. Бул 5 күндүк тур жээкте эс алуу, жергиликтүү тамак-аш, бүркүт менен аңчылык көрсөтүүлөр жана түндүк жээктеги байыркы петроглифтерди камтыйт.'
    ),
    location: t('Issyk-Kul Region', 'Иссык-Кульская область', 'Ысык-Көл облусу'),
    duration: t('5 days', '5 дней', '5 күн'),
    highlights: arr(
      ['Second-largest alpine lake in the world', 'Ancient petroglyphs at Cholpon-Ata', 'Traditional eagle hunting show', 'Mineral-rich healing waters', 'Tien Shan mountain backdrop'],
      ['Второе по величине высокогорное озеро в мире', 'Древние петроглифы в Чолпон-Ате', 'Традиционное шоу беркутничьей охоты', 'Целебные минеральные воды', 'Горы Тянь-Шаня на фоне'],
      ['Дүйнөдөгү экинчи чоң тоо көлү', 'Чолпон-Атадагы байыркы петроглифтер', 'Салттуу бүркүт менен аңчылык', 'Дарык минералдуу суу', 'Теңир-Тоо тоолорунун фону']
    ),
    tips: arr(
      ['Best visited June through September', 'Bring sunscreen — altitude intensifies UV', 'Try local smoked fish (omul)', 'Book accommodation early in peak summer'],
      ['Лучшее время — с июня по сентябрь', 'Возьмите солнцезащитный крем', 'Попробуйте копчёную рыбу омуль', 'Бронируйте жильё заранее летом'],
      ['Июн–сентябр эң жакшы', 'Күн коргооч крем алгыла', 'Омул балыкты татып көрүңүз', 'Жайлуу мезгилде алдын ала брондоңуз']
    ),
    activities: arr(
      ['Beach swimming', 'Boat excursions', 'Petroglyph museum visit', 'Local cuisine tasting', 'Eagle hunting demonstration'],
      ['Купание на пляже', 'Лодочные экскурсии', 'Музей петроглифов', 'Дегустация кухни', 'Демонстрация беркутничьей охоты'],
      ['Жээкте сууга чуума', 'Кайык экскурсиялары', 'Петроглиф музейи', 'Жергиликтүү тамак-аш', 'Бүркүт менен аңчылык']
    ),
    includedServices: arr(
      ['Accommodation', 'Breakfast & Dinner', 'Transport', 'Guide', 'Entrance Fees'],
      ['Проживание', 'Завтрак и ужин', 'Транспорт', 'Гид', 'Входные билеты'],
      ['Жатакана', 'Эртең мененки жана кечки тамак', 'Транспорт', 'Гид', 'Кирүү акысы']
    ),
  },
  '2': {
    title: t('Jeti-Oguz Red Rocks Adventure', 'Приключение у красных скал Джеты-Огуз', 'Жеты-Өгүз кызыл таштары'),
    description: t(
      'Marvel at the legendary Seven Bulls rock formation and the Broken Heart cliff. Trek through lush valleys, soak in natural hot springs, and stay in a traditional yurt camp.',
      'Восхититесь скалой Семь Быков и утёсом Разбитое Сердце. Пройдите по зелёным долинам, искупайтесь в горячих источниках и остановитесь в юртовом лагере.',
      'Жети Өгүз таш формациясын жана Сынган Жүрөк кыясын көрүңүз. Жашыл өрөөндөрдө жөө жүрүңүз, ысык булактарга чумулуңуз жана боз үй лагеринде жайлашыңыз.'
    ),
    location: t('Jeti-Oguz, Issyk-Kul', 'Джеты-Огуз, Иссык-Куль', 'Жеты-Өгүз, Ысык-Көл'),
    duration: t('3 days', '3 дня', '3 күн'),
    highlights: arr(
      ['Seven Bulls (Jeti-Oguz) rock formation', 'Broken Heart cliff viewpoint', 'Natural hot springs', 'Red sandstone landscapes', 'Traditional yurt camp'],
      ['Скала Семь Быков', 'Смотровая Разбитое Сердце', 'Горячие источники', 'Красные песчаники', 'Юртовый лагерь'],
      ['Жети Өгүз таштары', 'Сынган Жүрөк көрүнүшү', 'Ысык булактар', 'Кызыл таш пейзаждары', 'Боз үй лагери']
    ),
    tips: arr(
      ['Visit early morning for best light', 'Hot springs best in cooler months', 'Wear sturdy hiking boots', 'Bring warm layers for evenings'],
      ['Приезжайте рано утром', 'Источники лучше в прохладные месяцы', 'Наденьте треккинговые ботинки', 'Возьмите тёплую одежду на вечер'],
      ['Эртең менен баргыла', 'Ысык булактар салкын айларда жакшы', 'Бекем бут кийим кийиңиз', 'Кечке жылуу кийим алгыла']
    ),
    activities: arr(
      ['Valley trekking', 'Hot spring bathing', 'Horse riding', 'Photography', 'Yurt camp experience'],
      ['Поход по долине', 'Купание в источниках', 'Верховая езда', 'Фотосъёмка', 'Проживание в юрте'],
      ['Өрөөндө жөө жүрүү', 'Ысык булактарга чумулуу', 'Ат минүү', 'Сүрөткө тартуу', 'Боз үй тажрыйбасы']
    ),
    includedServices: arr(
      ['Yurt Accommodation', 'All Meals', 'Horse Riding', 'Guide', 'Hot Spring Entry'],
      ['Проживание в юрте', 'Все приёмы пищи', 'Верховая езда', 'Гид', 'Вход в источники'],
      ['Боз үйдө жатакана', 'Бардык тамак-аш', 'Ат минүү', 'Гид', 'Ысык булак кирүүсү']
    ),
  },
  '3': {
    title: t('Skazka Canyon Fairy Tale Walk', 'Прогулка по каньону Сказка', 'Сказка каньонундагы сейилдөө'),
    description: t(
      'Wander through the magical Fairy Tale Canyon where wind-sculpted red and yellow clay formations create an otherworldly landscape perfect for photography.',
      'Прогуляйтесь по волшебному каньону Сказка, где ветром выточенные красные и жёлтые глиняные формации создают сказочный пейзаж для фотосъёмки.',
      'Шамалдын кырккан кызыл жана сары балчык формациялары бар укмуштуу Сказка каньонунда сейилдеңиз — сүрөткө тартуу үчүн идеалдуу.'
    ),
    location: t('Skazka Canyon, Issyk-Kul', 'Каньон Сказка, Иссык-Куль', 'Сказка каньону, Ысык-Көл'),
    duration: t('1 day', '1 день', '1 күн'),
    highlights: arr(
      ['Wind-sculpted clay formations', 'Red and yellow canyon walls', 'Issyk-Kul lake views nearby', 'Unique geological landscape', 'Excellent photography spot'],
      ['Глиняные формации', 'Красные и жёлтые стены каньона', 'Виды на Иссык-Куль', 'Уникальный геологический ландшафт', 'Отличное место для фото'],
      ['Шамал кырккан балчык формациялары', 'Кызыл жана сары каньон дубалдары', 'Ысык-Көл көрүнүшү', 'Уникалдуу геологиялык пейзаж', 'Сүрөткө тартуу үчүн мыкты жер']
    ),
    tips: arr(
      ['Best light at sunrise and sunset', 'Wear comfortable walking shoes', 'Bring plenty of water', 'Combine with Issyk-Kul beach visit'],
      ['Лучший свет на рассвете и закате', 'Удобная обувь для ходьбы', 'Возьмите воду', 'Сочетайте с пляжем Иссык-Куля'],
      ['Күн чыгуу жана батуу убактысы жакшы', 'Ыңгайлуу бут кийим', 'Суу алгыла', 'Ысык-Көл жээги менен бириктириңиз']
    ),
    activities: arr(
      ['Canyon walking tour', 'Photography session', 'Geological exploration', 'Lakeside picnic'],
      ['Прогулка по каньону', 'Фотосессия', 'Геологическое исследование', 'Пикник у озера'],
      ['Каньон боюнча сейилдөө', 'Сүрөткө тартуу', 'Геологиялык изилдөө', 'Көл жээгинде пикник']
    ),
    includedServices: arr(
      ['Transport', 'Lunch', 'Guide', 'Photography Tips'],
      ['Транспорт', 'Обед', 'Гид', 'Советы по фотосъёмке'],
      ['Транспорт', 'Түшкү тамак', 'Гид', 'Сүрөткө тартуу кеңештери']
    ),
  },
  '4': {
    title: t('Grigoriev Gorge Nature Trek', 'Поход по ущелью Григорьевка', 'Григорьевка өрөөнүндөгү жөө жүрүү'),
    description: t(
      'Hike through one of the most beautiful gorges in Kyrgyzstan along the Chon-Ak-Suu River through spruce forests and alpine meadows with nomadic shepherds.',
      'Пройдите по одному из красивейших ущелий Кыргызстана вдоль реки Чон-Ак-Суу через еловые леса и альпийские луга к кочевым пастухам.',
      'Кыргызстандын эң кооз өрөөндөрүнүн бири — Чон-Ак-Суу дарыясы боюнча карагай токойлору жана жайлоолор аркылуу жөө жүрүңүз.'
    ),
    location: t('Grigoriev Gorge, Issyk-Kul', 'Ущелье Григорьевка, Иссык-Куль', 'Григорьевка өрөөнү, Ысык-Көл'),
    duration: t('2 days', '2 дня', '2 күн'),
    highlights: arr(
      ['Chon-Ak-Suu River trail', 'Spruce forest landscapes', 'Nomadic shepherd encounters', 'Fresh kymyz tasting', 'Alpine meadow camping'],
      ['Тропа вдоль Чон-Ак-Суу', 'Еловые леса', 'Встречи с пастухами', 'Дегустация кымыза', 'Кемпинг на лугах'],
      ['Чон-Ак-Суу дарыясы боюнча жол', 'Карагай токойлору', 'Койчулар менен жолугушуу', 'Кымыз ичүү', 'Жайлоодо кемпинг']
    ),
    tips: arr(
      ['Trail is moderate difficulty', 'Weather changes quickly in gorge', 'Respect nomadic camps privacy', 'Carry rain jacket'],
      ['Тропа средней сложности', 'Погода в ущелье меняется быстро', 'Уважайте частную жизнь кочевников', 'Возьмите дождевик'],
      ['Жол орточо кыйындыкта', 'Аба ыргы тез өзгөрөт', 'Кочмо лагерлердин купуялыгына сыйлаңыз', 'Жамгыр курткасын алгыла']
    ),
    activities: arr(
      ['River valley hiking', 'Forest trekking', 'Kymyz tasting', 'Wildlife spotting', 'Camping'],
      ['Поход по долине', 'Треккинг в лесу', 'Дегустация кымыза', 'Наблюдение за животными', 'Кемпинг'],
      ['Өрөөн боюнча жөө жүрүү', 'Токойдо жүрүү', 'Кымыз ичүү', 'Жаныбарларды байкоо', 'Кемпинг']
    ),
    includedServices: arr(
      ['Camping Gear', 'Meals', 'Guide', 'Transport'],
      ['Кемпинговое снаряжение', 'Питание', 'Гид', 'Транспорт'],
      ['Кемпинг жабдуулары', 'Тамак-аш', 'Гид', 'Транспорт']
    ),
  },
  '5': {
    title: t('Semenov Gorge Alpine Experience', 'Альпийское ущелье Семёновка', 'Семёновка өрөөнүндөгү альпий тажрыйба'),
    description: t(
      'Explore Semenov Gorge with wide green meadows and snow-capped peaks. Visit a felt-making workshop and experience authentic Kyrgyz hospitality.',
      'Исследуйте ущелье Семёновка с широкими зелёными лугами и заснеженными вершинами. Посетите мастерскую по производству войлока.',
      'Семёновка өрөөнүнүн кең жашыл жайлоолору жана картуу чокуларын көрүңүз. Кийиз жасоо цехине барып, кыргыз меймандостугун сезиңиз.'
    ),
    location: t('Semenov Gorge, Issyk-Kul', 'Ущелье Семёновка, Иссык-Куль', 'Семёновка өрөөнү, Ысык-Көл'),
    duration: t('2 days', '2 дня', '2 күн'),
    highlights: arr(
      ['Wide alpine meadows', 'Snow-capped Terskey Alatau peaks', 'Traditional felt workshop', 'River picnic spots', 'Kyrgyz hospitality experience'],
      ['Широкие альпийские луга', 'Заснеженные вершины Терскей Ала-Тоо', 'Мастерская войлока', 'Места для пикника', 'Кыргызское гостеприимство'],
      ['Кең альпий жайлоолор', 'Картуу Тескей Ала-Тоо чокулары', 'Кийиз цехи', 'Пикник жайлары', 'Кыргыз меймандостугу']
    ),
    tips: arr(
      ['Great for families', 'Workshop visit best on weekdays', 'Bring camera for meadow views', 'Try local honey and kurut'],
      ['Подходит для семей', 'Мастерская лучше в будни', 'Возьмите камеру', 'Попробуйте мёд и курут'],
      ['Үй-бүлөлөр үчүн ылайыктуу', 'Цех жумуш күнү жакшы', 'Камера алгыла', 'Бал жана курут татып көрүңүз']
    ),
    activities: arr(
      ['Meadow walking', 'Felt-making workshop', 'River picnic', 'Photography', 'Local food tasting'],
      ['Прогулка по лугам', 'Мастерская войлока', 'Пикник у реки', 'Фотосъёмка', 'Дегустация еды'],
      ['Жайлоодо сейилдөө', 'Кийиз цехи', 'Дарыя жээгинде пикник', 'Сүрөткө тартуу', 'Жергиликтүү тамак-аш']
    ),
    includedServices: arr(
      ['Guesthouse Stay', 'Breakfast', 'Workshop Visit', 'Guide'],
      ['Проживание в гостевом доме', 'Завтрак', 'Посещение мастерской', 'Гид'],
      ['Конак үйдө жатакана', 'Эртең мененки тамак', 'Цехке баруу', 'Гид']
    ),
  },
  '6': {
    title: t('Son-Kul Nomadic Life', 'Кочевая жизнь на Сон-Куле', 'Сон-Көлдөгү көчмө жашоо'),
    description: t(
      'Journey to sacred Son-Kul Lake at 3,016 meters. Live with nomadic families in yurts, milk horses, help prepare beshbarmak, and witness starry skies.',
      'Отправьтесь на священное озеро Сон-Куль на высоте 3016 м. Живите с кочевниками в юртах, доите кобыл, готовьте бешбармак и наблюдайте звёздное небо.',
      'Ыйык Сон-Көл көлүнө (3016 м) саякатка чыгыңыз. Көчмөлөр менен боз үйдө жашап, бешбармак даярдап, жылдыздуу асманды көрүңүз.'
    ),
    location: t('Son-Kul Lake, Naryn', 'Озеро Сон-Куль, Нарын', 'Сон-Көл, Нарын'),
    duration: t('4 days', '4 дня', '4 күн'),
    highlights: arr(
      ['Alpine lake at 3,016m altitude', 'Authentic yurt accommodation', 'Nomadic family immersion', 'Traditional beshbarmak cooking', 'Starry night skies'],
      ['Высокогорное озеро 3016 м', 'Аутентичное проживание в юрте', 'Погружение в жизнь кочевников', 'Приготовление бешбармака', 'Звёздное небо'],
      ['3016 м бийиктиктеги тоо көлү', 'Чыныгы боз үй жатаканасы', 'Көчмө үй-бүлө менен жашоо', 'Бешбармак даярдоо', 'Жылдыздуу түн']
    ),
    tips: arr(
      ['Bring very warm clothing', 'Altitude may cause mild discomfort', 'Best June to September', 'No electricity at lake — embrace digital detox'],
      ['Возьмите очень тёплую одежду', 'Высота может вызывать дискомфорт', 'Лучшее время — июнь–сентябрь', 'На озере нет электричества'],
      ['Абдан жылуу кийим алгыла', 'Бийиктик теңсиздик түзүшү мүмкүн', 'Июн–сентябр жакшы', 'Көлдө электр жок — санариптен эс алуу']
    ),
    activities: arr(
      ['Yurt living', 'Horse milking', 'Beshbarmak cooking', 'Horse trekking', 'Stargazing'],
      ['Жизнь в юрте', 'Доение кобыл', 'Готовка бешбармака', 'Конный поход', 'Наблюдение звёзд'],
      ['Боз үйдө жашоо', 'Бээ саагуу', 'Бешбармак даярдоо', 'Ат минүү', 'Жылдыздарды байкоо']
    ),
    includedServices: arr(
      ['Yurt Stay', 'All Meals', 'Horse Trekking', 'Cultural Activities', 'Guide'],
      ['Проживание в юрте', 'Все приёмы пищи', 'Конный поход', 'Культурная программа', 'Гид'],
      ['Боз үйдө жатакана', 'Бардык тамак-аш', 'Ат минүү', 'Маданий иш-чаралар', 'Гид']
    ),
  },
  '7': {
    title: t('Ala-Archa National Park Hike', 'Поход в нацпарк Ала-Арча', 'Ала-Арча улуттук паркындагы жөө жүрүү'),
    description: t(
      'Discover alpine beauty just 40km from Bishkek. Trek to Ak-Sai Glacier viewpoint, spot ibex and marmots, and enjoy panoramic Tien Shan views.',
      'Откройте альпийскую красоту всего в 40 км от Бишкека. Поднимитесь к леднику Ак-Сай, встретите козерогов и сурков, насладитесь панорамой Тянь-Шаня.',
      'Бишкектен 40 км алыстыктагы альпий кооздугун көрүңүз. Ак-Сай муздугуна чыгып, тао эчкилерин көрүп, Теңир-Тоо панорамасынан ырахат алыңыз.'
    ),
    location: t('Ala-Archa, Chuy Region', 'Ала-Арча, Чуйская область', 'Ала-Арча, Чүй облусу'),
    duration: t('1 day', '1 день', '1 күн'),
    highlights: arr(
      ['Only 40km from Bishkek', 'Ak-Sai Glacier viewpoint', 'Wildlife spotting (ibex, marmots)', 'Pristine Tien Shan nature', 'Well-marked hiking trails'],
      ['Всего 40 км от Бишкека', 'Смотровая ледника Ак-Сай', 'Наблюдение за животными', 'Нетронутая природа Тянь-Шаня', 'Размеченные тропы'],
      ['Бишкектен 40 км', 'Ак-Сай муздугу көрүнүшү', 'Жаныбарларды байкоо', 'Теңир-Тоонун таза жаратылышы', 'Белгиленген жөө жолдор']
    ),
    tips: arr(
      ['Start early to avoid afternoon clouds', 'Park entry fee required', 'Bring layers — temperature drops at altitude', 'Popular on weekends — go weekday if possible'],
      ['Выезжайте рано утром', 'Нужен входной билет', 'Возьмите тёплую одежду', 'В выходные многолюдно'],
      ['Эртең менен чыгыңыз', 'Кирүү акысы төлөнөт', 'Жылуу кийим алгыла', 'Дем алыш күндөрү көп адам']
    ),
    activities: arr(
      ['Glacier viewpoint hike', 'Wildlife observation', 'Mountain photography', 'Nature walk'],
      ['Поход к леднику', 'Наблюдение за животными', 'Горная фотосъёмка', 'Прогулка на природе'],
      ['Муздук көрүнүшүнө чыгуу', 'Жаныбарларды байкоо', 'Тоо сүрөткө тартуу', 'Жаратылышта сейилдөө']
    ),
    includedServices: arr(
      ['Transport', 'Park Entry', 'Lunch', 'Professional Guide'],
      ['Транспорт', 'Вход в парк', 'Обед', 'Профессиональный гид'],
      ['Транспорт', 'Паркка кирүү', 'Түшкү тамак', 'Кесипкөй гид']
    ),
  },
  '8': {
    title: t('Tian Shan Horse Riding Expedition', 'Конная экспедиция по Тянь-Шаню', 'Теңир-Тоо ат минүү экспедициясы'),
    description: t(
      'Multi-day horseback journey through mountain passes and jailoo pastures along ancient Silk Road trails for intermediate riders.',
      'Многодневное конное путешествие через горные перевалы и джайлоо по древним тропам Великого шёлкового пути для опытных всадников.',
      'Орто деңгээлдеги ат минүүчүлөр үчүн тоо өткөлдөрү жана жайлоолор боюнча кылымдардык Жибек жолунун издери менен көп күндүк саякат.'
    ),
    location: t('Naryn Region', 'Нарынская область', 'Нарын облусу'),
    duration: t('6 days', '6 дней', '6 күн'),
    highlights: arr(
      ['Multi-day horseback expedition', 'Ancient Silk Road trails', 'Remote jailoo pastures', 'Mountain pass crossings', 'Experienced horse guides'],
      ['Многодневная конная экспедиция', 'Тропы Шёлкового пути', 'Отдалённые джайлоо', 'Переходы через перевалы', 'Опытные конные гиды'],
      ['Көп күндүк ат минүү экспедициясы', 'Жибек жолунун издери', 'Алыс жайлоолор', 'Тоо өткөлдөрүнөн өтүү', 'Таанымал ат гиддери']
    ),
    tips: arr(
      ['Intermediate riding skills required', 'Wear long pants and closed shoes', 'Saddle soreness is normal first days', 'Pack light — gear carried by horses'],
      ['Нужны навыки верховой езды', 'Носите длинные брюки и закрытую обувь', 'Натирание в первые дни — нормально', 'Пакуйте лёгкий багаж'],
      ['Ат минүү тажрыйбасы керек', 'Узун шым жана жабык бут кийим', 'Биринчи күндөр оору нормалдуу', 'Жеңил багаж алгыла']
    ),
    activities: arr(
      ['Horse trekking', 'Mountain pass riding', 'Jailoo camping', 'Nomadic culture visits', 'Silk Road trail exploration'],
      ['Конный поход', 'Переезд через перевалы', 'Кемпинг на джайлоо', 'Знакомство с кочевой культурой', 'Тропы Шёлкового пути'],
      ['Ат минүү', 'Өткөлдөрдөн өтүү', 'Жайлоодо кемпинг', 'Көчмө маданият', 'Жибек жолун изилдөө']
    ),
    includedServices: arr(
      ['Horse & Tack', 'Yurt Camps', 'All Meals', 'Experienced Guide', 'First Aid'],
      ['Лошадь и снаряжение', 'Юртовые лагеря', 'Все приёмы пищи', 'Опытный гид', 'Первая помощь'],
      ['Ат жана экипировка', 'Боз үй лагерлери', 'Бардык тамак-аш', 'Таанымал гид', 'Биринчи жардам']
    ),
  },
  '9': {
    title: t('Issyk-Kul Sunset Boat Cruise', 'Закатный круиз по Иссык-Кулю', 'Ысык-Көлдөгү күн батуу круизи'),
    description: t(
      'Sail across turquoise Issyk-Kul on a private boat cruise. Watch the sunset paint the mountains gold and swim in healing mineral-rich waters.',
      'Проплывите по бирюзовому Иссык-Кулю на частной лодке. Наблюдайте закат, окрашивающий горы в золото, и искупайтесь в целебных водах.',
      'Көк-жашыл Ысык-Көлдө жеке кайыкта сүзүңүз. Күн батууда тоолорду алтынга боёп, дарык сууга чумулуңуз.'
    ),
    location: t('Cholpon-Ata, Issyk-Kul', 'Чолпон-Ата, Иссык-Куль', 'Чолпон-Ата, Ысык-Көл'),
    duration: t('6 hours', '6 часов', '6 саат'),
    highlights: arr(
      ['Private boat on Issyk-Kul', 'Golden sunset over mountains', 'Swimming in mineral waters', 'Fresh fish barbecue on board', 'Panoramic lake views'],
      ['Частная лодка на Иссык-Куле', 'Золотой закат над горами', 'Купание в минеральных водах', 'Барбекю из свежей рыбы', 'Панорама озера'],
      ['Ысык-Көлдө жеке кайык', 'Тоолордун үстүндөгү алтын күн батуу', 'Минералдуу сууга чумулуу', 'Балык барбекю', 'Көл панорамасы']
    ),
    tips: arr(
      ['Bring swimwear and towel', 'Sunset timing varies by season', 'Motion sickness medicine if sensitive', 'Camera essential for sunset shots'],
      ['Возьмите купальник и полотенце', 'Время заката зависит от сезона', 'Таблетки от укачивания при необходимости', 'Камера обязательна'],
      ['Сууга чуума кийим жана сүлгү', 'Күн батуу убактысы мезгилге байланыштуу', 'Баш айлануу дарысы', 'Камера керек']
    ),
    activities: arr(
      ['Boat sailing', 'Sunset watching', 'Lake swimming', 'Onboard BBQ dining', 'Photography'],
      ['Плавание на лодке', 'Наблюдение заката', 'Купание в озере', 'Барбекю на борту', 'Фотосъёмка'],
      ['Кайыкта сүзүү', 'Күн батуу көрүү', 'Көлдө сууга чуума', 'Бортто барбекю', 'Сүрөткө тартуу']
    ),
    includedServices: arr(
      ['Boat Charter', 'BBQ Dinner', 'Swimming Gear', 'Captain & Crew'],
      ['Аренда лодки', 'Ужин-барбекю', 'Снаряжение для плавания', 'Капитан и экипаж'],
      ['Кайык ижарасы', 'Барбекю кечки тамак', 'Сууга чуума жабдуулары', 'Капитан жана экипаж']
    ),
  },
  '10': {
    title: t('Cholpon-Ata Paragliding Flight', 'Парапланерный полёт в Чолпон-Ате', 'Чолпон-Атада парапланеризм'),
    description: t(
      'Soar above Issyk-Kul Lake with certified instructors. Experience tandem flight with panoramic views from 1,500 meters altitude.',
      'Парите над Иссык-Кулем с сертифицированными инструкторами. Тандемный полёт с панорамным видом с высоты 1500 метров.',
      'Ысык-Көлдүн үстүндө сертификатталган инструкторлор менен учуңуз. 1500 метр бийиктиктен панорамалык көрүнүш.'
    ),
    location: t('Cholpon-Ata, Issyk-Kul', 'Чолпон-Ата, Иссык-Куль', 'Чолпон-Ата, Ысык-Көл'),
    duration: t('5 hours', '5 часов', '5 саат'),
    highlights: arr(
      ['Tandem paragliding flight', '1,500m altitude views', 'Certified professional pilots', 'Photo and video package', 'Issyk-Kul panorama'],
      ['Тандемный полёт', 'Виды с 1500 м', 'Сертифицированные пилоты', 'Фото и видео пакет', 'Панорама Иссык-Куля'],
      ['Тандем учуу', '1500 м көрүнүш', 'Сертификатталган пилоттор', 'Сүрөт жана видео', 'Ысык-Көл панорамасы']
    ),
    tips: arr(
      ['Weather dependent — may reschedule', 'Wear comfortable clothes and sneakers', 'Not recommended for heart conditions', 'Best wind conditions in morning'],
      ['Зависит от погоды — возможен перенос', 'Удобная одежда и кроссовки', 'Не рекомендуется при проблемах с сердцем', 'Лучшие условия утром'],
      ['Аба ыргына байланыштуу — жылдырылышы мүмкүн', 'Ыңгайлуу кийим жана кроссовка', 'Жүрөк оорулууга сунушталбайт', 'Эртең менен жакшы шарттар']
    ),
    activities: arr(
      ['Tandem paragliding', 'Aerial photography', 'Pre-flight briefing', 'Certificate presentation'],
      ['Тандемный полёт', 'Аэрофотосъёмка', 'Инструктаж перед полётом', 'Вручение сертификата'],
      ['Тандем учуу', 'Абдан сүрөткө тартуу', 'Учууга чейинки маалымат', 'Сертификат тапшыруу']
    ),
    includedServices: arr(
      ['Tandem Flight', 'Safety Equipment', 'Insurance', 'Photo Package', 'Transport'],
      ['Тандемный полёт', 'Снаряжение безопасности', 'Страховка', 'Фотопакет', 'Транспорт'],
      ['Тандем учуу', 'Коопсуздук жабдуулары', 'Камсыздандыруу', 'Сүрөт пакети', 'Транспорт']
    ),
  },
  '11': {
    title: t('Peak Lenin Base Camp Trek', 'Треккинг к базовому лагерю пика Ленина', 'Ленин чокусунун базалык лагерине жөө жүрүү'),
    description: t(
      'High-altitude trek to Peak Lenin base camp (7,134m). Cross glaciers and alpine deserts in the Pamir-Alay range with expert mountaineering guides.',
      'Высокогорный треккинг к базовому лагерю пика Ленина (7134 м). Пересечение ледников и альпийских пустынь в хребте Памиро-Алай с альпинистскими гидами.',
      'Ленин чокусунун (7134 м) базалык лагерине бийик тоо жөө жүрүү. Памир-Алай кыркасында муздук жана альпий чөлдөрдү кесип өтүү.'
    ),
    location: t('Osh Region', 'Ошская область', 'Ош облусу'),
    duration: t('10 days', '10 дней', '10 күн'),
    highlights: arr(
      ['Peak Lenin base camp (4,400m)', 'Pamir-Alay glacier landscapes', 'High-altitude alpine desert', 'Professional mountaineering guides', 'One of Central Asia highest peaks'],
      ['Базовый лагерь пика Ленина (4400 м)', 'Ледники Памиро-Алая', 'Высокогорная пустыня', 'Профессиональные альпинистские гиды', 'Одна из высочайших вершин ЦА'],
      ['Ленин чокусунун базалык лагери (4400 м)', 'Памир-Алай муздуктары', 'Бийик тоо чөлү', 'Кесипкөй альпинист гиддер', 'Борбордук Азиянын эң бийик чокуларынын бири']
    ),
    tips: arr(
      ['Excellent fitness required', 'Acclimatization days included', 'Altitude sickness awareness essential', 'Previous trekking experience recommended'],
      ['Отличная физическая форма обязательна', 'Дни акклиматизации включены', 'Важно знать о горной болезни', 'Рекомендуется опыт треккинга'],
      ['Жакшы дене даярдыгы керек', 'Адаптация күндөрү камтылган', 'Бийик тоо оорусу тууралуу билиңиз', 'Мурунку жөө туризм тажрыйбасы сунушталат']
    ),
    activities: arr(
      ['High-altitude trekking', 'Glacier crossing', 'Base camp exploration', 'Mountaineering training', 'Alpine photography'],
      ['Высокогорный треккинг', 'Переход через ледник', 'Исследование базового лагеря', 'Альпинистская подготовка', 'Альпийская фотосъёмка'],
      ['Бийик тоо жөө жүрүү', 'Муздук өтүү', 'Базалык лагерди изилдөө', 'Альпинизм даярдыгы', 'Альпий сүрөткө тартуу']
    ),
    includedServices: arr(
      ['Camping Equipment', 'All Meals', 'Porter Service', 'Mountaineering Guide', 'Permits'],
      ['Кемпинговое снаряжение', 'Все приёмы пищи', 'Услуги портеров', 'Альпинистский гид', 'Разрешения'],
      ['Кемпинг жабдуулары', 'Бардык тамак-аш', 'Портер кызматы', 'Альпинист гид', 'Уруксаттар']
    ),
  },
  '12': {
    title: t('Off-Road Jeep Safari', 'Джип-сафари по бездорожью', 'Жолсуз джип сафари'),
    description: t(
      'Navigate rugged mountain roads in a 4x4 through remote valleys. Cross rivers, climb to panoramic viewpoints, and discover hidden waterfalls.',
      'Проедьте по горным дорогам на внедорожнике через отдалённые долины. Пересекайте реки, поднимайтесь к смотровым площадкам и находите водопады.',
      'Алыс өрөөндөрдө 4x4 унаада тоо жолдорунда жүрүңүз. Дарыяларды кесип өтүп, көрүнүш жерлерине чыгып, жашыруун шаркыратмаларды табыңыз.'
    ),
    location: t('Song-Kol to Naryn', 'Сон-Куль — Нарын', 'Сон-Көл — Нарын'),
    duration: t('3 days', '3 дня', '3 күн'),
    highlights: arr(
      ['4x4 off-road adventure', 'Remote mountain valleys', 'River crossings', 'Panoramic viewpoints', 'Hidden waterfalls and burial mounds'],
      ['Внедорожное приключение 4x4', 'Отдалённые горные долины', 'Переправы через реки', 'Панорамные смотровые', 'Водопады и курганы'],
      ['4x4 жолсуз саякат', 'Алыс тоо өрөөндөрү', 'Дарыя өтүүлөрү', 'Панорамалык көрүнүш', 'Шаркыратмалар жана кургандар']
    ),
    tips: arr(
      ['Not for those prone to motion sickness', 'Dusty roads — bring bandana', 'Camera secured for bumpy rides', 'Flexible itinerary based on road conditions'],
      ['Не подходит при укачивании', 'Пыльные дороги — возьмите платок', 'Закрепите камеру', 'Гибкий маршрут в зависимости от дорог'],
      ['Баш айланууга ыңгайсыз', 'Чаңдуу жолдор — мараз алгыла', 'Камераны бекемдеңиз', 'Жол шарттарына ылайык ийкемдүү маршрут']
    ),
    activities: arr(
      ['4x4 off-road driving', 'River crossing', 'Viewpoint photography', 'Remote village visits', 'Waterfall discovery'],
      ['Внедорожная езда', 'Переправа через реку', 'Фото с смотровых', 'Посещение отдалённых сёл', 'Поиск водопадов'],
      ['4x4 унаа жүрүү', 'Дарыя өтүү', 'Көрүнүштөн сүрөткө тартуу', 'Алыс айылдарга баруу', 'Шаркыратма издөө']
    ),
    includedServices: arr(
      ['4x4 Vehicle', 'Driver-Guide', 'Accommodation', 'Meals', 'Fuel'],
      ['Внедорожник 4x4', 'Водитель-гид', 'Проживание', 'Питание', 'Топливо'],
      ['4x4 унаа', 'Айдоочу-гид', 'Жатакана', 'Тамак-аш', 'Отун']
    ),
  },
};

// Tours 13-22 continued in part 2
export const tourItemsPart2 = {
  '13': {
    title: t('Burana Tower & Silk Road Heritage', 'Башня Бурана и наследие Шёлкового пути', 'Бурана мурасы жана Жибек жолу мурасы'),
    description: t(
      'Visit the 11th-century Burana Tower minaret, remnants of ancient Balasagun city, and a field of stone balbals — unique Turkic grave markers on the Silk Road.',
      'Посетите минарет башни Бурана XI века, руины древнего города Баласагун и поле каменных балбалов — уникальных тюркских надгробий на Шёлковом пути.',
      'XI кылымдагы Бурана мурасын, байыркы Баласагун шаарынын калдыктарын жана Жибек жолундагы уникалдуу таш балбалдарды көрүңүз.'
    ),
    location: t('Tokmok, Chuy Region', 'Токмок, Чуйская область', 'Токмок, Чүй облусу'),
    duration: t('Half day', 'Полдня', 'Жарым күн'),
    highlights: arr(
      ['11th-century Burana minaret', 'Ancient Balasagun ruins', 'Turkic balbal stone statues', 'Silk Road archaeological site', 'Chuy Valley panorama'],
      ['Минарет Бурана XI века', 'Руины Баласагуна', 'Тюркские балбалы', 'Археологический объект Шёлкового пути', 'Панорама долины Чуй'],
      ['XI кылым Бурана мурасы', 'Баласагун калдыктары', 'Түрк балбалдары', 'Жибек жолу археологиялык объектиси', 'Чүй өрөөнүнүн панорамасы']
    ),
    tips: arr(
      ['Easy walk suitable for all ages', 'Small museum on site', 'Combine with Bishkek city tour', 'Best visited spring through autumn'],
      ['Лёгкая прогулка для всех возрастов', 'Небольшой музей на месте', 'Сочетайте с туром по Бишкеку', 'Лучше весной и осенью'],
      ['Бардык курак үчүн жеңил сейилдөө', 'Жерде кичинекей музей', 'Бишкек шаар туры менен бириктириңиз', 'Жаз жана күз жакшы']
    ),
    activities: arr(
      ['Tower climbing', 'Archaeological site tour', 'Balbal field exploration', 'Museum visit', 'Photography'],
      ['Подъём на башню', 'Экскурсия по раскопкам', 'Поле балбалов', 'Посещение музея', 'Фотосъёмка'],
      ['Мурага чыгуу', 'Археологиялык объект', 'Балбалдар талаасы', 'Музейге баруу', 'Сүрөткө тартуу']
    ),
    includedServices: arr(
      ['Transport', 'Entrance Fees', 'Guide', 'Museum Access'],
      ['Транспорт', 'Входные билеты', 'Гид', 'Доступ в музей'],
      ['Транспорт', 'Кирүү акысы', 'Гид', 'Музейге кирүү']
    ),
  },
  '14': {
    title: t('Tash-Rabat Caravanserai Journey', 'Путешествие к караван-сараю Таш-Рабат', 'Таш-Рабат караван-сарайына саякат'),
    description: t(
      'Journey to the 15th-century stone caravanserai Tash-Rabat, a Silk Road inn at 3,200m altitude in the At-Bashy Range. Explore the remote Naryn wilderness.',
      'Отправьтесь к каменному караван-сараю Таш-Рабат XV века — постоялому двору Шёлкового пути на высоте 3200 м в хребте Ат-Баши.',
      'Ат-Башы кыркасында 3200 м бийиктиктеги XV кылымдагы Таш-Рабат таш караван-сарайына саякатка чыгыңыз.'
    ),
    location: t('Naryn Region', 'Нарынская область', 'Нарын облусу'),
    duration: t('2 days', '2 дня', '2 күн'),
    highlights: arr(
      ['15th-century stone caravanserai', 'Silk Road merchant inn', '3,200m altitude setting', 'At-Bashy mountain range', 'Remote Naryn wilderness'],
      ['Каменный караван-сарай XV века', 'Постоялый двор караванов', 'Высота 3200 м', 'Хребет Ат-Баши', 'Дикая природа Нарына'],
      ['XV кылым таш караван-сарай', 'Соода каравандарынын мейманканасы', '3200 м бийиктик', 'Ат-Башы кыркаты', 'Нарындын тийбеген жаратылышы']
    ),
    tips: arr(
      ['Road is rough — 4x4 recommended', 'Very cold at night even in summer', 'No shops nearby — bring supplies', 'Stunning starry skies at altitude'],
      ['Дорога трудная — нужен внедорожник', 'Ночью холодно даже летом', 'Магазинов нет — возьмите запасы', 'Потрясающее звёздное небо'],
      ['Жол оор — 4x4 сунушталат', 'Жайында да түнү суук', 'Дүкөндөр жок — запас алгыла', 'Жылдыздуу асман керемет']
    ),
    activities: arr(
      ['Caravanserai exploration', 'Silk Road history tour', 'Mountain valley hiking', 'Yurt overnight stay', 'Stargazing'],
      ['Исследование караван-сарая', 'История Шёлкового пути', 'Поход по горной долине', 'Ночь в юрте', 'Наблюдение звёзд'],
      ['Караван-сарайды изилдөө', 'Жибек жолу тарыхы', 'Тоо өрөөнүндө жүрүү', 'Боз үйдө түнөө', 'Жылдыздарды байкоо']
    ),
    includedServices: arr(
      ['4x4 Transport', 'Yurt Accommodation', 'All Meals', 'Guide', 'Entrance Fees'],
      ['Транспорт 4x4', 'Проживание в юрте', 'Все приёмы пищи', 'Гид', 'Входные билеты'],
      ['4x4 транспорт', 'Боз үйдө жатакана', 'Бардык тамак-аш', 'Гид', 'Кирүү акысы']
    ),
  },
  '15': {
    title: t('Karakol City & Cuisine Tour', 'Городской и гастрономический тур Каракол', 'Каракол шаар жана тамак-аш туру'),
    description: t(
      "Explore Karakol's unique Dungan and Uyghur culinary heritage. Visit ashlan-fu masters, the Orthodox cathedral, Dungan mosque, and enjoy Central Asian flavors.",
      'Откройте уникальную дунганскую и уйгурскую кухню Каракола. Посетите мастеров ашлян-фу, православный собор, дунганскую мечеть и насладитесь вкусами Центральной Азии.',
      'Караколдун уникалдуу дунган жана уйгур тамак-аш мурасын көрүңүз. Ашлян-фу устаттарын, православие соборун, дунган мечитин көрүп, Борбордук Азия даамдарын татыңыз.'
    ),
    location: t('Karakol, Issyk-Kul', 'Каракол, Иссык-Куль', 'Каракол, Ысык-Көл'),
    duration: t('7 hours', '7 часов', '7 саат'),
    highlights: arr(
      ['Famous ashlan-fu noodle soup', 'Dungan mosque architecture', 'Holy Trinity Orthodox Cathedral', 'Karakol animal market (Sunday)', 'Multi-ethnic culinary heritage'],
      ['Знаменитый суп ашлян-фу', 'Архитектура дунганской мечети', 'Собор Святой Троицы', 'Животноводческий рынок (воскресенье)', 'Многонациональная кухня'],
      ['Атактуу ашлян-фу супу', 'Дунган мечитинин архитектурасы', 'Ыйык Троица собору', 'Мал базары (жекшемби)', 'Көп улуттуу тамак-аш мурасы']
    ),
    tips: arr(
      ['Visit animal market on Sunday morning', 'Ashlan-fu best at local canteens', 'Try kurut and local honey', 'Wear comfortable walking shoes'],
      ['Рынок лучше в воскресенье утром', 'Ашлян-фу лучше в столовых', 'Попробуйте курут и мёд', 'Удобная обувь для ходьбы'],
      ['Жекшемби эртең базарга баргыла', 'Ашлян-фу жергиликтүү ашканада жакшы', 'Курут жана бал татып көрүңүз', 'Ыңгайлуу бут кийим']
    ),
    activities: arr(
      ['Food tasting tour', 'Walking city tour', 'Mosque and cathedral visits', 'Local market exploration', 'Restaurant lunch'],
      ['Гастрономический тур', 'Пешая экскурсия', 'Посещение мечети и собора', 'Местный рынок', 'Обед в ресторане'],
      ['Тамак-аш дегустациясы', 'Жөө шаар туру', 'Мечит жана собор', 'Жергиликтүү базар', 'Ресторанда түшкү тамак']
    ),
    includedServices: arr(
      ['Food Tastings', 'Walking Tour', 'Restaurant Lunch', 'Local Guide'],
      ['Дегустации', 'Пешая экскурсия', 'Обед в ресторане', 'Местный гид'],
      ['Тамак-аш дегустациясы', 'Жөө тур', 'Ресторанда түшкү тамак', 'Жергиликтүү гид']
    ),
  },
  '16': {
    title: t('Cholpon-Ata Resort & Petroglyphs', 'Курорт Чолпон-Ата и петроглифы', 'Чолпон-Ата курорту жана петроглифтер'),
    description: t(
      'Discover Cholpon-Ata resort town, the open-air petroglyph museum with 2,000+ Bronze Age rock carvings, and Ruh Ordo cultural center on Issyk-Kul shore.',
      'Откройте курортный город Чолпон-Ата, музей петроглифов под открытым небом с более чем 2000 наскальных рисунков бронзового века и культурный центр Рух Ордо.',
      'Чолпон-Ата курорт шаарын, 2000+ баалуу таш тарых музейин жана Ысык-Көл жээгиндеги Рух Ордо маданий борборун көрүңүз.'
    ),
    location: t('Cholpon-Ata, Issyk-Kul', 'Чолпон-Ата, Иссык-Куль', 'Чолпон-Ата, Ысык-Көл'),
    duration: t('1 day', '1 день', '1 күн'),
    highlights: arr(
      ['2,000+ Bronze Age petroglyphs', 'Ruh Ordo cultural center', 'Issyk-Kul northern shore beaches', 'Resort town atmosphere', 'Open-air museum'],
      ['Более 2000 петроглифов бронзового века', 'Культурный центр Рух Ордо', 'Пляжи северного берега', 'Курортная атмосфера', 'Музей под открытым небом'],
      ['2000+ баалуу таш тарых', 'Рух Ордо маданий борбору', 'Түндүк жээк пляждары', 'Курорт атмосферасы', 'Ачык аба музейи']
    ),
    tips: arr(
      ['Petroglyphs best seen in morning light', 'Ruh Ordo has chapels of world religions', 'Beach season June-August', 'Local fish restaurants recommended'],
      ['Петроглифы лучше утром', 'В Рух Ордо — часовни разных религий', 'Пляжный сезон — июнь–август', 'Рекомендуем рыбные рестораны'],
      ['Петроглифтер эртең менен жакшы', 'Рух Ордодо дүйнө диндеринин часовнялары', 'Жээк мезгили июн–август', 'Балык ресторандары сунушталат']
    ),
    activities: arr(
      ['Petroglyph museum tour', 'Ruh Ordo cultural visit', 'Beach relaxation', 'Resort town walk', 'Local dining'],
      ['Экскурсия по петроглифам', 'Посещение Рух Ордо', 'Отдых на пляже', 'Прогулка по курорту', 'Местная кухня'],
      ['Петроглиф музейи', 'Рух Ордо көрүү', 'Жээкте эс алуу', 'Курортту сейилдөө', 'Жергиликтүү тамак-аш']
    ),
    includedServices: arr(
      ['Transport', 'Museum Entry', 'Guide', 'Lunch'],
      ['Транспорт', 'Вход в музей', 'Гид', 'Обед'],
      ['Транспорт', 'Музей кирүүсү', 'Гид', 'Түшкү тамак']
    ),
  },
  '17': {
    title: t('Nomadic Cultural Experience', 'Погружение в кочевую культуру', 'Көчмө маданий тажрыйба'),
    description: t(
      'Half-day immersion in Kyrgyz nomadic culture near Bishkek. Learn yurt assembly, watch komuz music performance, taste kymyz and beshbarmak with a local family.',
      'Полдневное погружение в кочевую культуру недалеко от Бишкека. Научитесь собирать юрту, послушайте комуз, попробуйте кымыз и бешбармак с местной семьёй.',
      'Бишкектин жанындагы көчмө маданиятка жарым күнүк тажрыйба. Боз үй орнотууну үйрөнүп, комуз угуп, кымыз жана бешбармак ичиңиз.'
    ),
    location: t('Chuy Valley, near Bishkek', 'Долина Чуй, недалеко от Бишкека', 'Чүй өрөөнү, Бишкек жанында'),
    duration: t('Half day', 'Полдня', 'Жарым күн'),
    highlights: arr(
      ['Yurt assembly demonstration', 'Komuz traditional music', 'Kymyz and beshbarmak tasting', 'Felt craft demonstration', 'Local family hospitality'],
      ['Демонстрация сборки юрты', 'Традиционная музыка на комузе', 'Дегустация кымыза и бешбармака', 'Мастер-класс по войлоку', 'Гостеприимство местной семьи'],
      ['Боз үй орнотуу көрсөтүүсү', 'Комуз музыкасы', 'Кымыз жана бешбармак', 'Кийиз кол өнөрчүлүгү', 'Жергиликтүү үй-бүлө меймандостугу']
    ),
    tips: arr(
      ['Great introduction to Kyrgyz culture', 'Suitable for all ages', 'Vegetarian options available on request', 'Photography welcome with permission'],
      ['Отличное знакомство с культурой', 'Подходит для всех возрастов', 'Вегетарианские блюда по запросу', 'Фото с разрешения'],
      ['Маданиятка мыкты тааныштыруу', 'Бардык курак үчүн', 'Вегетариан тамак суроо боюнча', 'Уруксат менен сүрөткө тартуу']
    ),
    activities: arr(
      ['Yurt assembly workshop', 'Komuz music performance', 'Traditional food tasting', 'Felt craft demo', 'Cultural Q&A session'],
      ['Мастер-класс по юрте', 'Выступление на комузе', 'Дегустация еды', 'Демонстрация войлока', 'Культурная беседа'],
      ['Боз үй мастер-классы', 'Комуз концерти', 'Салттуу тамак-аш', 'Кийиз демонстрациясы', 'Маданий суроо-жооп']
    ),
    includedServices: arr(
      ['Transport', 'Cultural Program', 'Traditional Meal', 'Guide', 'Craft Demo'],
      ['Транспорт', 'Культурная программа', 'Традиционный обед', 'Гид', 'Мастер-класс'],
      ['Транспорт', 'Маданий программа', 'Салттуу тамак', 'Гид', 'Кол өнөрчүлүк демо']
    ),
  },
  '18': {
    title: t('Kyrgyzstan Photography Expedition', 'Фотоэкспедиция по Кыргызстану', 'Кыргызстан фото экспедициясы'),
    description: t(
      'Two-day photography tour to Jeti-Oguz, Skazka Canyon, and Issyk-Kul with a professional guide. Capture golden hour landscapes and learn composition techniques.',
      'Двухдневный фототур в Джеты-Огуз, каньон Сказка и на Иссык-Куль с профессиональным гидом. Снимайте пейзажи в золотой час и учитесь композиции.',
      'Жеты-Өгүз, Сказка каньону жана Ысык-Көлгө 2 күндүк фото тур. Алтын саат пейзаждарын тартып, композицияны үйрөнүңүз.'
    ),
    location: t('Issyk-Kul Region', 'Иссык-Кульская область', 'Ысык-Көл облусу'),
    duration: t('2 days', '2 дня', '2 күн'),
    highlights: arr(
      ['Jeti-Oguz golden hour shots', 'Skazka Canyon unique formations', 'Issyk-Kul sunset photography', 'Professional photo guide', 'Post-processing workshop'],
      ['Съёмка на рассвете в Джеты-Огуз', 'Уникальные формации Сказки', 'Закат на Иссык-Куле', 'Профессиональный фотогид', 'Мастер-класс по обработке'],
      ['Жеты-Өгүздө алтын саат', 'Сказканын уникалдуу формациялары', 'Ысык-Көлдө күн батуу', 'Кесипкөй фото гид', 'Пост-обработка мастер-классы']
    ),
    tips: arr(
      ['Bring DSLR or mirrorless camera', 'Wide-angle and telephoto lenses recommended', 'Tripod essential for sunrise/sunset', 'Extra batteries — cold drains power'],
      ['Возьмите DSLR или беззеркалку', 'Рекомендуем широкоугольный и телеобъектив', 'Штатив обязателен', 'Запасные батареи — холод разряжает'],
      ['DSLR же mirrorless камера', 'Кең бурчтуу жана телеобъектив', 'Трипод керек', 'Кошумча батарея — суук разрядтайт']
    ),
    activities: arr(
      ['Sunrise photography session', 'Canyon landscape shooting', 'Sunset lake photography', 'Composition workshop', 'Photo editing session'],
      ['Съёмка на рассвете', 'Пейзажи каньона', 'Закат у озера', 'Мастер-класс композиции', 'Сессия обработки фото'],
      ['Күн чыгуу сүрөткө тартуу', 'Каньон пейзаждары', 'Көлдө күн батуу', 'Композиция мастер-классы', 'Сүрөт өңдөө']
    ),
    includedServices: arr(
      ['Photo Guide', 'Transport', 'Accommodation', 'Meals', 'Editing Workshop'],
      ['Фотогид', 'Транспорт', 'Проживание', 'Питание', 'Мастер-класс обработки'],
      ['Фото гид', 'Транспорт', 'Жатакана', 'Тамак-аш', 'Өңдөө мастер-классы']
    ),
  },
  '19': {
    title: t('Wilderness Camping Adventure', 'Приключение с кемпингом в дикой природе', 'Жапайы жаратылышта кемпинг саякаты'),
    description: t(
      'Three-day wilderness camping in the mountains. Set up camp beside alpine rivers, cook over campfire, and sleep under the stars in pristine Tien Shan nature.',
      'Трёхдневный кемпинг в горах. Разбивайте лагерь у альпийских рек, готовьте на костре и спите под звёздами в нетронутой природе Тянь-Шаня.',
      '3 күндүк тоолук кемпинг. Альпий дарыялардын жанында лагерь куруп, оттуң үстүндө тамак даярдап, жылдыздар астында уктаңыз.'
    ),
    location: t('Grigoriev Gorge, Issyk-Kul', 'Ущелье Григорьевка, Иссык-Куль', 'Григорьевка өрөөнү, Ысык-Көл'),
    duration: t('3 days', '3 дня', '3 күн'),
    highlights: arr(
      ['Wilderness mountain camping', 'Campfire cooking experience', 'Alpine river campsites', 'Starry night skies', 'Pristine Tien Shan nature'],
      ['Кемпинг в горной дикой природе', 'Готовка на костре', 'Лагеря у альпийских рек', 'Звёздное небо', 'Нетронутая природа Тянь-Шаня'],
      ['Тоолук жапайы кемпинг', 'Оттуң үстүндө тамак', 'Альпий дарыя жанында лагерь', 'Жылдыздуу түн', 'Теңир-Тоонун таза жаратылышы']
    ),
    tips: arr(
      ['All camping gear provided', 'No showers — embrace nature', 'Warm sleeping bag essential', 'Leave no trace principles followed'],
      ['Всё снаряжение предоставляется', 'Душа нет — это часть приключения', 'Тёплый спальник обязателен', 'Принцип «не оставляй следов»'],
      ['Бардык жабдуу берилет', 'Душ жок — жаратылышка багыштаңыз', 'Жылуу уктоо каптуу керек', 'Из калтырбоо принциби']
    ),
    activities: arr(
      ['Camp setup and breakdown', 'Campfire cooking', 'River fishing', 'Night stargazing', 'Nature hiking'],
      ['Установка и сбор лагеря', 'Готовка на костре', 'Рыбалка', 'Наблюдение звёзд', 'Походы на природе'],
      ['Лагерь орнотуу', 'Оттуң үстүндө тамак', 'Балык уулоо', 'Жылдыздарды байкоо', 'Жаратылышта жөө жүрүү']
    ),
    includedServices: arr(
      ['Camping Equipment', 'All Meals', 'Guide', 'Transport', 'Fishing Gear'],
      ['Кемпинговое снаряжение', 'Все приёмы пищи', 'Гид', 'Транспорт', 'Рыболовное снаряжение'],
      ['Кемпинг жабдуулары', 'Бардык тамак-аш', 'Гид', 'Транспорт', 'Балык уулоо жабдуулары']
    ),
  },
  '20': {
    title: t('Beginner Horse Riding Day', 'Верховая езда для начинающих', 'Жаңыдан баштагандар үчүн ат минүү'),
    description: t(
      'Perfect introduction to Kyrgyz horse culture for beginners. Learn basic riding on gentle horses, visit a jailoo pasture, and enjoy traditional lunch in a yurt.',
      'Идеальное знакомство с кочевой культурой для начинающих. Освойте базовую верховую езду, посетите джайлоо и пообедайте в юрте.',
      'Жаңыдан баштагандар үчүн көчмө маданиятка мыкты тааныштыруу. Жумшак аттарда ат минүүнү үйрөнүп, жайлоого барып, боз үйдө түшкү тамак ичиңиз.'
    ),
    location: t('Chuy Valley', 'Долина Чуй', 'Чүй өрөөнү'),
    duration: t('6 hours', '6 часов', '6 саат'),
    highlights: arr(
      ['Beginner-friendly gentle horses', 'Basic riding lesson included', 'Jailoo pasture visit', 'Traditional yurt lunch', 'No experience required'],
      ['Спокойные лошади для новичков', 'Урок верховой езды', 'Посещение джайлоо', 'Обед в юрте', 'Опыт не требуется'],
      ['Жумшак аттар', 'Ат минүү сабагы', 'Жайлоого баруу', 'Боз үйдө түшкү тамак', 'Тажрыйба керек эмес']
    ),
    tips: arr(
      ['Wear long pants and closed shoes', 'Helmets provided', 'Start with 1-2 hour ride before full day', 'Children welcome from age 8'],
      ['Длинные брюки и закрытая обувь', 'Шлемы предоставляются', 'Начните с 1-2 часов', 'Дети от 8 лет'],
      ['Узун шым жана жабык бут кийим', 'Шлем берилет', '1-2 сааттан баштаңыз', '8 жаштан баштап балдар']
    ),
    activities: arr(
      ['Riding lesson', 'Guided horse trek', 'Jailoo visit', 'Yurt lunch', 'Horse care introduction'],
      ['Урок езды', 'Конная прогулка с гидом', 'Посещение джайлоо', 'Обед в юрте', 'Знакомство с уходом за лошадьми'],
      ['Ат минүү сабагы', 'Гид менен ат минүү', 'Жайлоо көрүү', 'Боз үйдө түшкү тамак', 'Ат багуу тааныштыруу']
    ),
    includedServices: arr(
      ['Horse Rental', 'Riding Lesson', 'Lunch', 'Guide', 'Safety Gear'],
      ['Аренда лошади', 'Урок езды', 'Обед', 'Гид', 'Защитное снаряжение'],
      ['Ат ижарасы', 'Ат минүү сабагы', 'Түшкү тамак', 'Гид', 'Коопсуздук жабдуулары']
    ),
  },
  '21': {
    title: t('Terskey Alatau Multi-Day Hike', 'Многодневный поход по Терскей Ала-Тоо', 'Тескей Ала-Тоо көп күндүк жөө жүрүү'),
    description: t(
      'Trek the Terskey Alatau range along the southern shore of Issyk-Kul. Cross high passes, camp beside alpine lakes, and descend through walnut forests to Karakol.',
      'Пройдите по хребту Терскей Ала-Тоо вдоль южного берега Иссык-Куля. Пересеките перевалы, разбивайте лагерь у альпийских озёр и спуститесь через ореховые леса к Караколу.',
      'Ысык-Көлдүн түштүк жэги боюнча Тескей Ала-Тоо кыркатында жөө жүрүңүз. Өткөлдөрдөн өтүп, альпий көлдөрдө лагерь куруп, жаңгак токойлору аркылуу Караколго түшүңүз.'
    ),
    location: t('Karakol Region', 'Каракольский район', 'Каракол району'),
    duration: t('5 days', '5 дней', '5 күн'),
    highlights: arr(
      ['Terskey Alatau mountain range', 'High pass crossings', 'Alpine lake campsites', 'Walnut forest descent', 'Arrival in historic Karakol'],
      ['Хребет Терскей Ала-Тоо', 'Переходы через перевалы', 'Лагеря у альпийских озёр', 'Спуск через ореховые леса', 'Прибытие в Каракол'],
      ['Тескей Ала-Тоо кыркаты', 'Өткөлдөрдөн өтүү', 'Альпий көлдөрдө лагерь', 'Жаңгак токойу аркылуу түшүү', 'Тарыхый Караколго келүү']
    ),
    tips: arr(
      ['Good fitness level required', 'Waterproof gear essential', 'Walnut forests best in autumn', 'Porter service available'],
      ['Нужна хорошая физическая форма', 'Непромокаемое снаряжение обязательно', 'Ореховые леса лучше осенью', 'Услуги портеров доступны'],
      ['Жакшы дене даярдыгы керек', 'Сууну өткөрбөгөн жабдуу керек', 'Жаңгак токойу күздө жакшы', 'Портер кызматы бар']
    ),
    activities: arr(
      ['Multi-day mountain trekking', 'High pass crossing', 'Alpine lake camping', 'Forest hiking', 'Karakol town arrival'],
      ['Многодневный горный поход', 'Переход через перевал', 'Кемпинг у озёр', 'Поход через лес', 'Прибытие в Каракол'],
      ['Көп күндүк тоо жөө жүрүү', 'Өткөлдөн өтүү', 'Көл жанында кемпинг', 'Токойдо жүрүү', 'Караколго келүү']
    ),
    includedServices: arr(
      ['Camping Gear', 'All Meals', 'Porter', 'Experienced Guide', 'Permits'],
      ['Кемпинговое снаряжение', 'Все приёмы пищи', 'Портер', 'Опытный гид', 'Разрешения'],
      ['Кемпинг жабдуулары', 'Бардык тамак-аш', 'Портер', 'Таанымал гид', 'Уруксаттар']
    ),
  },
  '22': {
    title: t('Pamir Highway Jeep Adventure', 'Джип-приключение по Памирскому тракту', 'Памир тракты боюнча джип саякаты'),
    description: t(
      "Epic 8-day journey along the legendary Pamir Highway through Kyrgyzstan's southern mountains. Cross high-altitude passes and witness landscapes rivaling the Himalayas.",
      'Эпическое 8-дневное путешествие по легендарному Памирскому тракту через южные горы Кыргызстана. Пересеките высокогорные перевалы и увидьте пейзажи, сравнимые с Гималаями.',
      'Кыргызстандын түштүк тоолору боюнча улуу Памир тракты менен 8 күндүк эпикалык саякат. Бийик өткөлдөрдөн өтүп, Гималайга барабар пейзаждарды көрүңүз.'
    ),
    location: t('Osh to Tajikistan Border', 'Ош — граница с Таджикистаном', 'Ош — Тажикстан чек арасы'),
    duration: t('8 days', '8 дней', '8 күн'),
    highlights: arr(
      ['Legendary Pamir Highway', 'High-altitude mountain passes', 'Remote southern Kyrgyzstan', 'Himalayan-scale landscapes', 'Cross-border adventure option'],
      ['Легендарный Памирский тракт', 'Высокогорные перевалы', 'Отдалённый юг Кыргызстана', 'Пейзажи гималайского масштаба', 'Возможность трансграничного тура'],
      ['Улуу Памир тракты', 'Бийик тоо өткөлдөрү', 'Кыргызстандын алыс түштүгү', 'Гималайга барабар пейзаждар', 'Чек ара аралык саякат мүмкүнчүлүгү']
    ),
    tips: arr(
      ['Border permits arranged by tour operator', 'Altitude acclimatization included', 'Very remote — limited phone signal', 'Best June through September'],
      ['Пограничные разрешения оформляет оператор', 'Акклиматизация включена', 'Очень отдалённо — связь ограничена', 'Лучшее время — июнь–сентябрь'],
      ['Чек ара уруксаттарын уюштуруучу берет', 'Адаптация камтылган', 'Алыс — байланыш чектелүү', 'Июн–сентябр жакшы']
    ),
    activities: arr(
      ['Pamir Highway driving', 'Mountain pass crossings', 'Remote village visits', 'High-altitude photography', 'Border region exploration'],
      ['Поездка по Памирскому тракту', 'Переходы через перевалы', 'Посещение отдалённых сёл', 'Высокогорная фотосъёмка', 'Исследование приграничья'],
      ['Памир тракты боюнча жүрүү', 'Өткөлдөрдөн өтүү', 'Алыс айылдарга баруу', 'Бийик тоо сүрөткө тартуу', 'Чек ара аймагын изилдөө']
    ),
    includedServices: arr(
      ['4x4 Vehicle', 'Driver-Guide', 'Hotels & Guesthouses', 'All Meals', 'Border Permits'],
      ['Внедорожник 4x4', 'Водитель-гид', 'Отели и гостевые дома', 'Все приёмы пищи', 'Пограничные разрешения'],
      ['4x4 унаа', 'Айдоочу-гид', 'Отелдер жана конак үйлөр', 'Бардык тамак-аш', 'Чек ара уруксаттары']
    ),
  },
};
