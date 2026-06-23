export const content = {
  nc: {
    ru: {
      faq: [
        { q: "Что такое родстер?", a: "Двухместный автомобиль со съёмным верхом." },
        { q: "Зимой в нём холодно ездить?", a: "Нет, при исправной печке и крыше ездить зимой комфортно." },
        { q: "У него роторный двигатель?", a: "Нет. На NC ставились рядные 4-цилиндровые моторы 1.8 (MZR LF) и 2.0 (MZR LF-DE/LF-VE)." },
        { q: "Он надёжный?", a: "Надёжность зависит от обслуживания. Серьёзных конструктивных болезней нет, машина достаточно надёжна и бюджетна в обслуживании." },
        { q: "Какой ресурс двигателя?", a: "Ориентировочно 150 000–250 000 км при своевременном обслуживании." },
        { q: "Чем отличаются дорестайл и рестайлинги (NC1/NC2/NC3)?", a: "<b>NC1 (2005–2008)</b> — дорестайл, отличался бамперами, фарами и салоном. <b>NC2</b> — добавили круиз-контроль, изменили подвеску (кастор), кованый коленвал на МКПП, перепрошивку двигателя, доработали систему стабилизации и бортовой компьютер. <b>NC3 (2013)</b> — минимальные отличия от NC2: новый передний бампер, чёрная консоль, чёрные колпачки ступиц, пиротехническая защита пешехода." },
        { q: "Какие версии продавались в России?", a: "Три версии: Base, Automatic и Sport — с разным уровнем оснащения." },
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
        { q: "What is a roadster?", a: "A two-seat car with a removable/folding top." },
        { q: "Is it cold to drive in winter?", a: "No — with a working heater and roof it is comfortable in winter." },
        { q: "Does it have a rotary engine?", a: "No. The NC uses inline-4 MZR engines: 1.8 (LF) and 2.0 (LF-DE/LF-VE)." },
        { q: "Is it reliable?", a: "Reliability depends on maintenance. There are no major design flaws; the car is reasonably reliable and cheap to maintain." },
        { q: "What is the engine lifespan?", a: "Roughly 150,000–250,000 km with timely maintenance." },
        { q: "Differences between pre-facelift and facelifts (NC1/NC2/NC3)?", a: "<b>NC1 (2005–2008)</b> — pre-facelift; differed in bumpers, lights and interior. <b>NC2</b> — added cruise control, revised suspension (caster), forged crankshaft on manuals, engine remap, improved stability system and trip computer. <b>NC3 (2013)</b> — minor changes vs NC2: new front bumper, black console, black hub caps, pyrotechnic pedestrian protection." },
        { q: "Which versions were sold in Russia?", a: "Three: Base, Automatic and Sport, with different equipment levels." },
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
  nd: { ru: {}, en: {} },
};
