const content = {
  nc: {
    ru: {
      faq: [
        { q: "Какие двигатели ставились на NC?", a: "Рядные 4-цилиндровые: 1.8 (MZR LF) и 2.0 (MZR LF-DE/LF-VE). Ресурс ориентировочно 150 000–250 000 км при своевременном обслуживании." },
        { q: "Чем отличаются дорестайл и рестайлинги (NC1/NC2/NC3)?", a: "<b>NC1 (2005–2008)</b> — дорестайл, отличался бамперами, фарами и салоном. <b>NC2</b> — добавили круиз-контроль, изменили подвеску (кастор), кованый коленвал на МКПП, перепрошивку двигателя, доработали систему стабилизации и бортовой компьютер. <b>NC3 (2013)</b> — минимальные отличия от NC2: новый передний бампер, чёрная консоль, чёрные колпачки ступиц, пиротехническая защита пешехода." },
        { q: "Скрипит центральная защёлка крыши", a: "Лечится обслуживанием/смазкой механизма защёлки (есть руководства в сообществах)." },
        { q: "В салон попадает вода", a: "Чаще всего — негерметичные клипсы крыши; нужно их загерметизировать и прочистить дренажи." },
        { q: "Тугое переключение передач", a: "Помогает замена масла в механизме кулисы (селектора)." },
        { q: "Двигатель стучит на холодную, стук пропадает на оборотах", a: "Вероятно, заслонки впускного коллектора (ресурс 60 000–80 000 км). Лечится заменой или удалением." },
        { q: "Плавают обороты после снятия клеммы АКБ", a: "ЭБУ сбросил адаптацию; нужно проехать 30–100 км для переобучения. Если не помогает — чистка дроссельной заслонки." },
        { q: "Свист под капотом", a: "Обычно проскальзывает изношенный ручейковый ремень. Тест водой помогает отличить ремень от ролика." },
        { q: "Гул сзади на ходу", a: "Чаще всего изношенная задняя ступица, а не редуктор." },
      ],
      service: {
        intro: "Регламент и расходники для Mazda MX-5 NC (моторы 1.8 и 2.0).",
        tables: [
          { title: "Моторное масло", columns: ["Параметр", "Значение"], rows: [
            ["Тип", "5W-30 или 5W-40"],
            ["Объём (2.0)", "~4.5 л"], ["Объём (1.8)", "~4.2 л"],
            ["Интервал", "8 000–10 000 км"],
            ["Фильтр (OEM)", "SHY1-14-302"],
            ["Сливной болт", "17 мм + медное кольцо"],
          ]},
          { title: "Свечи зажигания", columns: ["Двигатель", "Свеча", "Интервал"], rows: [
            ["2.0", "Denso ITV20", "70 000 км"],
            ["1.8", "NGK TR5AI-13", "70 000 км"],
          ]},
          { title: "Трансмиссия и редуктор", columns: ["Узел", "Жидкость", "Объём", "Интервал"], rows: [
            ["МКПП", "GL-4 75W-90 (напр. Motul Gear 300)", "~2.1 л", "50 000–70 000 км"],
            ["Редуктор", "GL-5 70W-90 (напр. Motul Gear 300 LS)", "~0.7–0.9 л", "50 000–70 000 км"],
            ["АКПП", "Aisin AFW+", "~4 л", "по регламенту"],
          ]},
          { title: "Тормоза", columns: ["Параметр", "Значение"], rows: [
            ["Жидкость", "DOT 4 или 5.1"],
            ["Интервал замены", "2–4 года"],
            ["Передний диск", "вентилируемый, 290 мм"],
            ["Задний диск", "невентилируемый, 270 мм"],
            ["Колодки (перед)", "TRW GDB3401"],
          ]},
          { title: "Топливные фильтры", columns: ["Фильтр", "Номер", "Интервал"], rows: [
            ["Грубой очистки", "CY01-13-ZE1 / LFB6-13-ZE1", "60 000–100 000 км"],
            ["Тонкой очистки", "N133-30-65 / LFG1-13-ZE0", "60 000–100 000 км"],
          ]},
          { title: "Колёса и резина", columns: ["Параметр", "Значение"], rows: [
            ["Резина (база, 16″)", "205/50 R16"],
            ["Резина (Sport, 17″)", "205/45 R17"],
            ["Диски", "16×6.5J / 17×7J"],
            ["Разболтовка (PCD)", "5×114.3"],
            ["Ступичное отверстие", "67.1 мм"],
            ["Вылет (ET)", "~45 (16″) / ~55 (17″)"],
            ["Крепёж", "гайки M12×1.5"],
          ]},
          { title: "Антифриз и щётки стеклоочистителя", columns: ["Параметр", "Значение"], rows: [
            ["Антифриз", "Mazda FL22 Long Life (премикс 55/45)"],
            ["Объём системы охлаждения", "~7.5 л"],
            ["Щётки (водитель / пассажир)", "450 мм (18″) / 450 мм (18″)"],
          ]},
        ],
      },
      links: [
        { title: "NCpedia", url: "https://ncpedia.ru/", description: "Русскоязычная база знаний по MX-5 NC — FAQ, обслуживание, доработки." },
        { title: "Drive2 — Mazda MX-5 NC", url: "https://www.drive2.ru/experience/mazda/mx5/", description: "Бортжурналы и опыт владельцев." },
        { title: "MX-5 Miata Forum (miata.net)", url: "https://forum.miata.net/", description: "Крупнейший англоязычный форум по всем поколениям." },
        { title: "MX5things", url: "https://www.mx5things.com/", description: "Англоязычные руководства и каталоги запчастей." },
      ],
      manuals: [
        { title: "Руководство по ремонту NC", description: "Заводское руководство по ремонту (workshop manual). Файл будет добавлен.", status: "soon" },
        { title: "Каталог запчастей (EPC)", description: "Электронный каталог деталей NC. Файл будет добавлен.", status: "soon" },
        { title: "Руководство пользователя", description: "Owner's manual NC. Файл будет добавлен.", status: "soon" },
      ],
    },
    en: {
      faq: [
        { q: "Which engines did the NC use?", a: "Inline-4 MZR engines: 1.8 (LF) and 2.0 (LF-DE/LF-VE). Lifespan roughly 150,000–250,000 km with timely maintenance." },
        { q: "Differences between pre-facelift and facelifts (NC1/NC2/NC3)?", a: "<b>NC1 (2005–2008)</b> — pre-facelift; differed in bumpers, lights and interior. <b>NC2</b> — added cruise control, revised suspension (caster), forged crankshaft on manuals, engine remap, improved stability system and trip computer. <b>NC3 (2013)</b> — minor changes vs NC2: new front bumper, black console, black hub caps, pyrotechnic pedestrian protection." },
        { q: "The roof centre latch squeaks", a: "Fixed by servicing/lubricating the latch mechanism (guides available in the community)." },
        { q: "Water gets into the cabin", a: "Usually leaking roof clips; reseal them and clean the drains." },
        { q: "Stiff gear shifting", a: "Replacing the oil in the shifter (selector) mechanism helps." },
        { q: "Engine knocks when cold, noise disappears with revs", a: "Likely the intake manifold flapper valves (60,000–80,000 km life). Fixed by replacement or removal." },
        { q: "Unstable idle after disconnecting the battery", a: "The ECU lost its adaptation; drive 30–100 km to relearn. If it persists, clean the throttle body." },
        { q: "Whistling under the hood", a: "Usually a worn serpentine belt slipping. A water test distinguishes belt from idler wear." },
        { q: "Humming from the rear while driving", a: "Most often a worn rear wheel hub, not the differential." },
      ],
      service: {
        intro: "Maintenance and consumables for the Mazda MX-5 NC (1.8 and 2.0 engines).",
        tables: [
          { title: "Engine oil", columns: ["Parameter", "Value"], rows: [
            ["Type", "5W-30 or 5W-40"],
            ["Capacity (2.0)", "~4.5 L"], ["Capacity (1.8)", "~4.2 L"],
            ["Interval", "8,000–10,000 km"],
            ["Filter (OEM)", "SHY1-14-302"],
            ["Drain bolt", "17 mm + copper washer"],
          ]},
          { title: "Spark plugs", columns: ["Engine", "Plug", "Interval"], rows: [
            ["2.0", "Denso ITV20", "70,000 km"],
            ["1.8", "NGK TR5AI-13", "70,000 km"],
          ]},
          { title: "Transmission & differential", columns: ["Unit", "Fluid", "Capacity", "Interval"], rows: [
            ["Manual", "GL-4 75W-90 (e.g. Motul Gear 300)", "~2.1 L", "50,000–70,000 km"],
            ["Differential", "GL-5 70W-90 (e.g. Motul Gear 300 LS)", "~0.7–0.9 L", "50,000–70,000 km"],
            ["Automatic", "Aisin AFW+", "~4 L", "per schedule"],
          ]},
          { title: "Brakes", columns: ["Parameter", "Value"], rows: [
            ["Fluid", "DOT 4 or 5.1"],
            ["Replacement", "every 2–4 years"],
            ["Front disc", "ventilated, 290 mm"],
            ["Rear disc", "solid, 270 mm"],
            ["Pads (front)", "TRW GDB3401"],
          ]},
          { title: "Fuel filters", columns: ["Filter", "Part no.", "Interval"], rows: [
            ["Coarse", "CY01-13-ZE1 / LFB6-13-ZE1", "60,000–100,000 km"],
            ["Fine", "N133-30-65 / LFG1-13-ZE0", "60,000–100,000 km"],
          ]},
          { title: "Wheels & tyres", columns: ["Parameter", "Value"], rows: [
            ["Tyres (base, 16″)", "205/50 R16"],
            ["Tyres (Sport, 17″)", "205/45 R17"],
            ["Wheels", "16×6.5J / 17×7J"],
            ["Bolt pattern (PCD)", "5×114.3"],
            ["Centre bore", "67.1 mm"],
            ["Offset (ET)", "~45 (16″) / ~55 (17″)"],
            ["Fasteners", "M12×1.5 nuts"],
          ]},
          { title: "Coolant & wiper blades", columns: ["Parameter", "Value"], rows: [
            ["Coolant", "Mazda FL22 Long Life (55/45 premix)"],
            ["Cooling system capacity", "~7.5 L"],
            ["Wipers (driver / passenger)", "450 mm (18″) / 450 mm (18″)"],
          ]},
        ],
      },
      links: [
        { title: "NCpedia", url: "https://ncpedia.ru/", description: "Russian MX-5 NC knowledge base — FAQ, maintenance, mods." },
        { title: "Drive2 — Mazda MX-5 NC", url: "https://www.drive2.ru/experience/mazda/mx5/", description: "Owner logs and real-world experience (Russian)." },
        { title: "MX-5 Miata Forum (miata.net)", url: "https://forum.miata.net/", description: "The largest English-language forum for all generations." },
        { title: "MX5things", url: "https://www.mx5things.com/", description: "English guides and parts catalogues." },
      ],
      manuals: [
        { title: "NC Workshop Manual", description: "Factory repair manual. File to be added.", status: "soon" },
        { title: "Parts Catalogue (EPC)", description: "NC electronic parts catalogue. File to be added.", status: "soon" },
        { title: "Owner's Manual", description: "NC owner's manual. File to be added.", status: "soon" },
      ],
    },
  },
  nd: {
    ru: {
      faq: [
        { q: "Какие двигатели у ND?", a: "Бензиновые Skyactiv-G атмосферные: 1.5 (131 л.с.) и 2.0 (160 л.с. на ND1, 184 л.с. на ND2 с 2019 г.)." },
        { q: "Чем отличаются ND1 и ND2?", a: "ND1 (2016–2018) и ND2 (2019–2023+). На ND2 мотор 2.0 получил 184 л.с., поднятые обороты, телескопическую регулировку руля и доработки. ND2 в целом считается чуть надёжнее." },
        { q: "Что такое RF?", a: "Retractable Fastback — версия с жёсткой складной крышей в стиле «тарга», в отличие от мягкого верха (soft-top)." },
        { q: "Какой мотор выбрать — 1.5 или 2.0?", a: "1.5 — очень отзывчивый и любит обороты. 2.0 ND1 делил коробку с 1.5 и считается менее удачным; 2.0 ND2 (184 л.с.) получил свою коробку. Рекомендуют 1.5 либо 2.0 ND2, а 2.0 ND1 — избегать." },
        { q: "Проблемы с коробкой передач", a: "На ранних ND (2015/2016) встречался брак термообработки шестерён 2-й и 3-й передач — внезапный выход из строя, менялось по гарантии. Также возможен износ синхронизаторов 2-й/3-й передач — слушайте хруст при тест-драйве." },
        { q: "Коррозия кузова", a: "У ND слабая заводская антикоррозийная обработка арок, порогов и полостей. Без дополнительной обработки арки и пороги начинают ржаветь, особенно при зимней эксплуатации." },
        { q: "Стук в задней подвеске", a: "На ранних ND1 — стук сзади из-за того, что верхние витки пружины бились друг о друга на больших неровностях. Mazda устранила это резиновыми проставками между витками." },
        { q: "Износ кожи сидений", a: "Кожаные сиденья на ND склонны к трещинам и потёртостям на боковинах уже при небольшом пробеге — качество кожи среднее." },
        { q: "Протирается мягкая крыша", a: "Мягкий верх на многих машинах трётся о рычаги механизма и повреждает ткань из-за избыточных производственных допусков." },
      ],
      service: {
        intro: "Регламент и расходники для Mazda MX-5 ND (Skyactiv-G 1.5 и 2.0).",
        tables: [
          { title: "Моторное масло", columns: ["Параметр", "Значение"], rows: [
            ["Тип", "0W-20 (рекоменд. Mazda; допускается 5W-30)"],
            ["Объём с фильтром", "~4.3 л"],
            ["Интервал", "по индикатору, не реже 12 мес / 12 000 км"],
          ]},
          { title: "Свечи зажигания", columns: ["Параметр", "Значение"], rows: [
            ["Тип", "иридиевые (Skyactiv-G)"],
            ["Интервал", "~120 000 км / 75 000 миль"],
            ["Важно", "не чистить иридиевые свечи металлической щёткой"],
          ]},
          { title: "Трансмиссия", columns: ["Узел", "Жидкость", "Примечание"], rows: [
            ["МКПП (6-ст.)", "Mazda MTF 75W-90 / эквивалент GL-4", "по регламенту"],
            ["Редуктор", "GL-5 75W-90", "по регламенту"],
            ["АКПП (6-ст.)", "Mazda ATF FZ", "по регламенту"],
          ]},
          { title: "Колёса и резина", columns: ["Параметр", "Значение"], rows: [
            ["Резина (1.5, 16″)", "195/50 R16"],
            ["Резина (2.0/Sport, 17″)", "205/45 R17"],
            ["Диски", "16×6.5J / 17×7J"],
            ["Разболтовка (PCD)", "4×100"],
            ["Ступичное отверстие", "54.1 мм"],
            ["Вылет (ET)", "+45"],
            ["Крепёж", "гайки M12×1.5"],
          ]},
          { title: "Тормоза, антифриз и щётки", columns: ["Параметр", "Значение"], rows: [
            ["Тормозная жидкость", "DOT 3 или DOT 4, замена раз в 2 года"],
            ["Антифриз", "Mazda FL22 Long Life, ~6 л"],
            ["Щётки (водитель / пассажир)", "450 мм (18″) / 450 мм (18″)"],
            ["Двигатели", "Skyactiv-G 1.5 (1496 см³) / 2.0 (1998 см³)"],
          ]},
        ],
      },
      links: [
        { title: "MX-5 Miata Forum (miata.net)", url: "https://forum.miata.net/", description: "Крупнейший форум, большой раздел по ND." },
        { title: "Mazda Owner's Manual (ND)", url: "https://owners-manual.mazda.com/gen/en/mx-5/", description: "Официальные руководства владельца по годам." },
        { title: "r/Miata", url: "https://www.reddit.com/r/Miata/", description: "Активное сообщество владельцев на Reddit." },
        { title: "Drive2 — Mazda MX-5 ND", url: "https://www.drive2.ru/experience/mazda/mx5/", description: "Бортжурналы владельцев (русскоязычные)." },
      ],
      manuals: [
        { title: "Руководство по ремонту ND", description: "Заводское руководство по ремонту. Файл будет добавлен.", status: "soon" },
        { title: "Owner's Manual (онлайн)", url: "https://owners-manual.mazda.com/gen/en/mx-5/", description: "Официальные онлайн-руководства Mazda по ND.", status: "available" },
        { title: "Каталог запчастей (EPC)", description: "Электронный каталог деталей ND. Файл будет добавлен.", status: "soon" },
      ],
    },
    en: {
      faq: [
        { q: "Which engines does the ND have?", a: "Naturally aspirated Skyactiv-G petrol engines: 1.5 (131 hp) and 2.0 (160 hp on ND1, 184 hp on ND2 from 2019)." },
        { q: "ND1 vs ND2 — what's the difference?", a: "ND1 (2016–2018) and ND2 (2019–2023+). The ND2 2.0 gained 184 hp, a higher redline, telescoping steering and other tweaks. The ND2 is generally considered slightly more reliable." },
        { q: "What is the RF?", a: "Retractable Fastback — a targa-style power hard top, as opposed to the soft top." },
        { q: "Which engine — 1.5 or 2.0?", a: "The 1.5 is eager and loves revs. The ND1 2.0 shared the 1.5's gearbox and is the weaker pick; the ND2 2.0 (184 hp) got its own. Buy the 1.5 or the ND2 2.0; avoid the ND1 2.0." },
        { q: "Gearbox problems", a: "Early ND (2015/2016) had faulty heat treatment on 2nd and 3rd gear teeth — sudden failure, replaced under warranty. Worn 2nd/3rd synchros are also possible; listen for grinding on a test drive." },
        { q: "Body corrosion", a: "The ND has minimal factory cavity protection or wheel-arch underseal. Without aftermarket treatment, arches, sills and cavities can corrode — especially on winter-driven cars." },
        { q: "Knock from the rear suspension", a: "Early ND1 cars had a rear clunk caused by the top coils of the spring hitting each other over big bumps. Mazda fixed it with rubber insulators between the coils." },
        { q: "Seat leather wear", a: "ND leather seats tend to crack and scuff on the bolsters at low mileage — leather quality is considered below average." },
        { q: "Soft top chafing", a: "On many cars the soft top rubs against the mechanism arms and damages the fabric, due to wide manufacturing tolerances." },
      ],
      service: {
        intro: "Maintenance and consumables for the Mazda MX-5 ND (Skyactiv-G 1.5 and 2.0).",
        tables: [
          { title: "Engine oil", columns: ["Parameter", "Value"], rows: [
            ["Type", "0W-20 (Mazda recommended; 5W-30 acceptable)"],
            ["Capacity with filter", "~4.3 L"],
            ["Interval", "per indicator, max 12 months / 12,000 km"],
          ]},
          { title: "Spark plugs", columns: ["Parameter", "Value"], rows: [
            ["Type", "iridium (Skyactiv-G)"],
            ["Interval", "~120,000 km / 75,000 mi"],
            ["Note", "do not clean iridium plugs with a wire brush"],
          ]},
          { title: "Transmission", columns: ["Unit", "Fluid", "Note"], rows: [
            ["Manual (6-spd)", "Mazda MTF 75W-90 / GL-4 equivalent", "per schedule"],
            ["Differential", "GL-5 75W-90", "per schedule"],
            ["Automatic (6-spd)", "Mazda ATF FZ", "per schedule"],
          ]},
          { title: "Wheels & tyres", columns: ["Parameter", "Value"], rows: [
            ["Tyres (1.5, 16″)", "195/50 R16"],
            ["Tyres (2.0/Sport, 17″)", "205/45 R17"],
            ["Wheels", "16×6.5J / 17×7J"],
            ["Bolt pattern (PCD)", "4×100"],
            ["Centre bore", "54.1 mm"],
            ["Offset (ET)", "+45"],
            ["Fasteners", "M12×1.5 nuts"],
          ]},
          { title: "Brakes, coolant & wipers", columns: ["Parameter", "Value"], rows: [
            ["Brake fluid", "DOT 3 or DOT 4, replace every 2 years"],
            ["Coolant", "Mazda FL22 Long Life, ~6 L"],
            ["Wipers (driver / passenger)", "450 mm (18″) / 450 mm (18″)"],
            ["Engines", "Skyactiv-G 1.5 (1496 cc) / 2.0 (1998 cc)"],
          ]},
        ],
      },
      links: [
        { title: "MX-5 Miata Forum (miata.net)", url: "https://forum.miata.net/", description: "The largest forum, with a big ND section." },
        { title: "Mazda Owner's Manual (ND)", url: "https://owners-manual.mazda.com/gen/en/mx-5/", description: "Official owner's manuals by model year." },
        { title: "r/Miata", url: "https://www.reddit.com/r/Miata/", description: "Active owner community on Reddit." },
        { title: "Drive2 — Mazda MX-5 ND", url: "https://www.drive2.ru/experience/mazda/mx5/", description: "Owner logs (Russian)." },
      ],
      manuals: [
        { title: "ND Workshop Manual", description: "Factory repair manual. File to be added.", status: "soon" },
        { title: "Owner's Manual (online)", url: "https://owners-manual.mazda.com/gen/en/mx-5/", description: "Official Mazda online owner's manuals for the ND.", status: "available" },
        { title: "Parts Catalogue (EPC)", description: "ND electronic parts catalogue. File to be added.", status: "soon" },
      ],
    },
  },
};
