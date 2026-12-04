/**
 * =========================================================
 *    37-MAKTAB — app.js
 *    1) SOZLAMALAR  2) MA'LUMOTLAR  3) UMUMIY  4) BO'LIMLAR  5) TEST
 *    =========================================================
 *
 * @format
 */

"use strict";

/* ---------------------------------------------------------
   1) SOZLAMALAR — maktab ma'lumotlarini SHU YERDA o'zgartiring
   --------------------------------------------------------- */
const SCHOOL = {
  address: "Manzilni shu yerga yozing (shahar, tuman, ko'cha)",
  phone: "+998 90 123 45 67",
  email: "info@37-maktab.uz",
  hours: "Dushanba – Shanba: 08:00 – 17:00",
};

/* ---------------------------------------------------------
   2) MA'LUMOTLAR
   --------------------------------------------------------- */
const SUBJECTS = [
  { id: "math", name: "Matematika", ico: "🧮", desc: "Algebra va geometriya" },
  { id: "uz", name: "Ona tili", ico: "📝", desc: "Til va adabiyot" },
  { id: "hist", name: "Tarix", ico: "🏛️", desc: "O'zbekiston va jahon tarixi" },
  { id: "eng", name: "Ingliz tili", ico: "🇬🇧", desc: "Grammatika va lug'at" },
  { id: "phys", name: "Fizika", ico: "⚛️", desc: "Mexanika va elektr" },
  { id: "it", name: "Informatika", ico: "💻", desc: "Kompyuter va dasturlash" },
  { id: "bio", name: "Biologiya", ico: "🧬", desc: "Tirik tabiat" },
  { id: "geo", name: "Geografiya", ico: "🌍", desc: "Yer va xaritalar" },
];

/* Test savollari: [savol, TO'G'RI javob, xato1, xato2, xato3, tushuntirish]
   (Variantlar o'yin paytida avtomatik aralashtiriladi.) */
const QUESTIONS = {
  math: [
    ["12 × 12 necha bo'ladi?", "144", "124", "132", "154", "12 × 12 = 144."],
    [
      "Tomonlari 8 va 5 bo'lgan to'g'ri to'rtburchakning yuzi qancha?",
      "40",
      "13",
      "26",
      "45",
      "Yuz = a × b = 8 × 5 = 40.",
    ],
    [
      "3x + 7 = 22 tenglamada x nimaga teng?",
      "5",
      "4",
      "6",
      "7",
      "3x = 15, demak x = 5.",
    ],
    [
      "Uchburchak ichki burchaklarining yig'indisi necha gradus?",
      "180°",
      "90°",
      "270°",
      "360°",
      "Har qanday uchburchakda burchaklar yig'indisi 180°.",
    ],
    [
      "√144 nimaga teng?",
      "12",
      "14",
      "16",
      "10",
      "12 × 12 = 144, demak ildiz 12.",
    ],
    ["240 ning 25 foizi qancha?", "60", "50", "40", "80", "240 ÷ 4 = 60."],
    [
      "Eng kichik tub son qaysi?",
      "2",
      "1",
      "3",
      "0",
      "2 — yagona juft tub son. 1 tub son hisoblanmaydi.",
    ],
    [
      "Aylana uzunligi formulasi qaysi?",
      "2πr",
      "πr²",
      "2r²",
      "πr",
      "C = 2πr. πr² — doira yuzi.",
    ],
    [
      "2⁵ (ikkining beshinchi darajasi) nimaga teng?",
      "32",
      "25",
      "10",
      "64",
      "2·2·2·2·2 = 32.",
    ],
    [
      "0,5 soni oddiy kasr ko'rinishida qanday yoziladi?",
      "1/2",
      "1/5",
      "2/3",
      "3/4",
      "0,5 = 5/10 = 1/2.",
    ],
  ],
  uz: [
    [
      "Ot qanday so'roqlarga javob beradi?",
      "kim? nima?",
      "qanday?",
      "nima qildi?",
      "qancha?",
      "Ot predmetni bildirib, «kim? nima?» so'rog'iga javob beradi.",
    ],
    [
      "Sifat qaysi so'roqqa javob beradi?",
      "qanday?",
      "kim?",
      "nima qildi?",
      "nechta?",
      "Sifat belgi bildiradi: qanday? qaysi?",
    ],
    [
      "Fe'l qaysi so'roqqa javob beradi?",
      "nima qildi?",
      "kim?",
      "qanday?",
      "qancha?",
      "Fe'l harakatni bildiradi: nima qildi? nima qilyapti?",
    ],
    [
      "«Kitob» so'zida nechta bo'g'in bor?",
      "2",
      "1",
      "3",
      "4",
      "Ki-tob — ikki bo'g'in.",
    ],
    [
      "«Katta» so'zining antonimi (qarama-qarshi ma'noli so'zi) qaysi?",
      "kichik",
      "baland",
      "uzun",
      "yirik",
      "Katta ↔ kichik.",
    ],
    [
      "«Chiroyli» so'ziga sinonim qaysi?",
      "go'zal",
      "xunuk",
      "yomon",
      "sovuq",
      "Go'zal — chiroyli bilan ma'nodosh.",
    ],
    [
      "So'roq gap oxiriga qaysi tinish belgisi qo'yiladi?",
      "so'roq belgisi (?)",
      "nuqta (.)",
      "undov belgisi (!)",
      "vergul (,)",
      "So'roq gap «?» bilan tugaydi.",
    ],
    [
      "«Kelajak» so'zi qaysi so'z turkumiga kiradi?",
      "ot",
      "fe'l",
      "sifat",
      "ravish",
      "«Kim? nima?» — kelajak nima? Demak, ot.",
    ],
    [
      "«Xamsa» asarining muallifi kim?",
      "Alisher Navoiy",
      "Bobur",
      "Abdulla Qodiriy",
      "Cho'lpon",
      "«Xamsa» — Alisher Navoiyning besh dostondan iborat buyuk asari.",
    ],
    [
      "Qaysi so'z to'g'ri yozilgan?",
      "ma'no",
      "mano",
      "maño",
      "ma-no",
      "Tutuq belgisi bilan: ma'no.",
    ],
  ],
  hist: [
    [
      "Amir Temur qaysi yilda tug'ilgan?",
      "1336",
      "1245",
      "1405",
      "1500",
      "Amir Temur 1336-yilda Kesh (Shahrisabz) yaqinida tug'ilgan.",
    ],
    [
      "O'zbekiston Respublikasi mustaqilligi qachon e'lon qilingan?",
      "1991-yil 1-sentyabr",
      "1990-yil 20-iyun",
      "1992-yil 8-dekabr",
      "1995-yil 1-sentyabr",
      "Mustaqillik kuni — 1 sentyabr.",
    ],
    [
      "Mirzo Ulug'bek rasadxonasi qaysi shaharda qurilgan?",
      "Samarqand",
      "Buxoro",
      "Xiva",
      "Toshkent",
      "Ulug'bek rasadxonasi XV asrda Samarqandda qurilgan.",
    ],
    [
      "Buyuk Ipak yo'li nimani bog'lagan?",
      "Sharq va G'arbni",
      "Shimol va Janubni",
      "Faqat Xitoy shaharlarini",
      "Faqat O'rta Osiyoni",
      "Savdo yo'li Xitoyni Yevropa bilan bog'lagan.",
    ],
    [
      "Al-Xorazmiy qaysi fanga asos solgan?",
      "Algebra",
      "Kimyo",
      "Biologiya",
      "Geografiya",
      "«Algebra» so'zi uning asari nomidan olingan.",
    ],
    [
      "O'zbekistonda Konstitutsiya kuni qachon nishonlanadi?",
      "8-dekabr",
      "1-sentyabr",
      "21-mart",
      "9-may",
      "Konstitutsiya 1992-yil 8-dekabrda qabul qilingan.",
    ],
    [
      "Boburiylar imperiyasiga kim asos solgan?",
      "Zahiriddin Muhammad Bobur",
      "Amir Temur",
      "Mirzo Ulug'bek",
      "Shayboniyxon",
      "Bobur 1526-yilda Hindistonda Boburiylar saltanatiga asos solgan.",
    ],
    [
      "«Tib qonunlari» asarining muallifi kim?",
      "Ibn Sino",
      "Al-Farobiy",
      "Beruniy",
      "Al-Buxoriy",
      "Ibn Sino (Avitsenna) — buyuk tabib va olim.",
    ],
    [
      "Registon maydoni qaysi shaharda joylashgan?",
      "Samarqand",
      "Buxoro",
      "Qo'qon",
      "Termiz",
      "Registon — Samarqandning mashhur me'moriy majmuasi.",
    ],
    [
      "Ichan-Qal'a qaysi shaharda joylashgan?",
      "Xiva",
      "Samarqand",
      "Buxoro",
      "Shahrisabz",
      "Ichan-Qal'a — Xivaning ichki qal'asi, YuNESKO merosi.",
    ],
  ],
  eng: [
    [
      "«Apple» so'zining tarjimasi qaysi?",
      "Olma",
      "Nok",
      "Uzum",
      "Anor",
      "Apple — olma.",
    ],
    [
      "«Go» fe'lining o'tgan zamon shakli qaysi?",
      "went",
      "goed",
      "gone",
      "goes",
      "Go — went — gone (noto'g'ri fe'l).",
    ],
    [
      "She ___ a student.",
      "is",
      "am",
      "are",
      "be",
      "She bilan «is» ishlatiladi.",
    ],
    [
      "«Child» so'zining ko'plik shakli qaysi?",
      "children",
      "childs",
      "childes",
      "childrens",
      "Child → children (noto'g'ri ko'plik).",
    ],
    [
      "«Hot» so'zining antonimi qaysi?",
      "cold",
      "warm",
      "big",
      "fast",
      "Hot ↔ cold.",
    ],
    [
      "«Thank you» ga qanday javob beriladi?",
      "You're welcome",
      "Good night",
      "See you",
      "I'm sorry",
      "«You're welcome» — «arzimaydi» degani.",
    ],
    [
      "I ___ breakfast every day.",
      "have",
      "has",
      "having",
      "am have",
      "I bilan «have» ishlatiladi.",
    ],
    [
      "«Yellow» rangi o'zbekchada qanday?",
      "sariq",
      "qizil",
      "ko'k",
      "yashil",
      "Yellow — sariq.",
    ],
    [
      "Qaysi gap to'g'ri?",
      "He doesn't like tea.",
      "He don't like tea.",
      "He not like tea.",
      "He doesn't likes tea.",
      "He/She/It bilan inkorda «doesn't» + fe'lning boshlang'ich shakli.",
    ],
    [
      "«Library» so'zining tarjimasi qaysi?",
      "kutubxona",
      "kitob do'koni",
      "maktab",
      "oshxona",
      "Library — kutubxona (bookstore — kitob do'koni).",
    ],
  ],
  phys: [
    [
      "Kuchning xalqaro (SI) birligi qaysi?",
      "nyuton",
      "joul",
      "vatt",
      "paskal",
      "Kuch nyutonda (N) o'lchanadi.",
    ],
    [
      "Yorug'likning vakuumdagi tezligi taxminan qancha?",
      "300 000 km/s",
      "3 000 km/s",
      "30 000 km/s",
      "3 000 000 km/s",
      "c ≈ 3·10⁸ m/s = 300 000 km/s.",
    ],
    [
      "Tekis harakatda tezlik formulasi qaysi?",
      "v = s / t",
      "v = s · t",
      "v = t / s",
      "v = s + t",
      "Tezlik = yo'l ÷ vaqt.",
    ],
    [
      "Suv normal bosimda necha °C da qaynaydi?",
      "100 °C",
      "90 °C",
      "0 °C",
      "212 °C",
      "Selsiy shkalasida 100 °C.",
    ],
    [
      "Erkin tushish tezlanishi taxminan qancha?",
      "9,8 m/s²",
      "1,6 m/s²",
      "98 m/s²",
      "3,7 m/s²",
      "g ≈ 9,8 m/s² (Yer yuzida).",
    ],
    [
      "Elektr tok kuchi qaysi birlikda o'lchanadi?",
      "amper",
      "volt",
      "om",
      "vatt",
      "Tok kuchi — amper (A).",
    ],
    [
      "Tovush qaysi muhitda tarqalmaydi?",
      "vakuumda",
      "suvda",
      "havoda",
      "po'latda",
      "Tovush tarqalishi uchun modda kerak, vakuumda modda yo'q.",
    ],
    [
      "Massaning SI birligi qaysi?",
      "kilogramm",
      "gramm",
      "nyuton",
      "litr",
      "SI da massa birligi — kilogramm (kg).",
    ],
    [
      "Om qonuni qaysi formula bilan ifodalanadi?",
      "I = U / R",
      "I = U · R",
      "U = I / R",
      "R = U · I",
      "Tok kuchi kuchlanishga to'g'ri, qarshilikka teskari proporsional.",
    ],
    [
      "Energiya qaysi birlikda o'lchanadi?",
      "joul",
      "nyuton",
      "amper",
      "metr",
      "Energiya va ish birligi — joul (J).",
    ],
  ],
  it: [
    [
      "CPU nima?",
      "Markaziy protsessor",
      "Operativ xotira",
      "Monitor",
      "Sichqoncha",
      "CPU — kompyuterning «miyasi».",
    ],
    ["1 bayt necha bitga teng?", "8", "4", "10", "16", "1 bayt = 8 bit."],
    [
      "HTML nimaning qisqartmasi?",
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyper Transfer Mail Link",
      "HTML — veb-sahifalar uchun belgilash tili.",
    ],
    [
      "Quyidagilardan qaysi biri kiritish qurilmasi?",
      "Klaviatura",
      "Printer",
      "Monitor",
      "Karnay",
      "Klaviatura ma'lumot kiritadi, qolganlari chiqaradi.",
    ],
    [
      "Qaysi kengaytma rasm faylini bildiradi?",
      ".jpg",
      ".mp3",
      ".exe",
      ".docx",
      ".jpg — rasm, .mp3 — audio, .exe — dastur, .docx — hujjat.",
    ],
    [
      "Ikkilik sanoq sistemasining asosi nechaga teng?",
      "2",
      "1",
      "8",
      "10",
      "Ikkilik tizimda faqat 0 va 1 raqamlari bor.",
    ],
    [
      "Python nima?",
      "Dasturlash tili",
      "Brauzer",
      "Operatsion tizim",
      "Antivirus",
      "Python — mashhur dasturlash tili.",
    ],
    [
      "RAM qanday xotira?",
      "Tezkor (operativ) xotira",
      "Doimiy xotira",
      "Bulutli xotira",
      "Flesh-xotira",
      "RAM kompyuter o'chganda ma'lumotni saqlamaydi.",
    ],
    [
      "Quyidagilardan qaysi biri brauzer?",
      "Google Chrome",
      "Microsoft Word",
      "Photoshop",
      "Excel",
      "Chrome — veb-saytlarni ko'rish dasturi.",
    ],
    [
      "Ctrl + C tugmalar birikmasi nima qiladi?",
      "Nusxa oladi",
      "Joylashtiradi",
      "Qirqib oladi",
      "Saqlaydi",
      "Ctrl+C — copy, Ctrl+V — paste, Ctrl+X — cut, Ctrl+S — save.",
    ],
  ],
  bio: [
    [
      "Fotosintez jarayoni qaysi organizmlarda sodir bo'ladi?",
      "O'simliklarda",
      "Hayvonlarda",
      "Odamlarda",
      "Zamburug'larda",
      "Yashil o'simliklar quyosh nuridan oziq hosil qiladi.",
    ],
    [
      "Odam yuragi necha kameradan iborat?",
      "4",
      "2",
      "3",
      "5",
      "Ikki bo'lmacha va ikki qorincha.",
    ],
    [
      "Hujayraning «energiya stansiyasi» qaysi organoid?",
      "Mitoxondriya",
      "Yadro",
      "Ribosoma",
      "Vakuola",
      "Mitoxondriyada hujayra energiyasi (ATF) hosil bo'ladi.",
    ],
    [
      "Qonda kislorodni tashuvchi hujayralar qaysilar?",
      "Eritrotsitlar",
      "Leykotsitlar",
      "Trombotsitlar",
      "Limfotsitlar",
      "Eritrotsitlardagi gemoglobin kislorod biriktiradi.",
    ],
    [
      "Odam hujayrasida nechta xromosoma bor?",
      "46",
      "23",
      "48",
      "64",
      "Odamda 23 juft, jami 46 xromosoma.",
    ],
    [
      "Yer yuzidagi eng katta sutemizuvchi qaysi?",
      "Ko'k kit",
      "Fil",
      "Jirafa",
      "Sher",
      "Ko'k kit — Yerdagi eng yirik hayvon.",
    ],
    [
      "Fotosintez paytida qaysi gaz ajralib chiqadi?",
      "Kislorod",
      "Karbonat angidrid",
      "Azot",
      "Vodorod",
      "O'simliklar CO₂ ni yutib, O₂ chiqaradi.",
    ],
    [
      "Voyaga yetgan odam skeletida nechta suyak bor?",
      "206",
      "106",
      "306",
      "256",
      "Katta yoshdagi odamda 206 ta suyak.",
    ],
    [
      "Hasharotlarning nechta oyog'i bor?",
      "6",
      "4",
      "8",
      "10",
      "Hasharotlar 3 juft (6 ta) oyoqli.",
    ],
    [
      "Qaysi vitamin sitrus mevalarda ko'p bo'ladi?",
      "C vitamini",
      "D vitamini",
      "K vitamini",
      "B12 vitamini",
      "Limon, apelsin — C vitamini manbai.",
    ],
  ],
  geo: [
    [
      "O'zbekistonning poytaxti qaysi shahar?",
      "Toshkent",
      "Samarqand",
      "Buxoro",
      "Namangan",
      "Toshkent — O'zbekiston poytaxti.",
    ],
    [
      "Eng katta okean qaysi?",
      "Tinch okeani",
      "Atlantika",
      "Hind",
      "Shimoliy Muz",
      "Tinch okeani Yer yuzining deyarli uchdan bir qismini egallaydi.",
    ],
    [
      "Dunyoning eng baland cho'qqisi qaysi?",
      "Everest (Jomolungma)",
      "Elbrus",
      "Kilimanjaro",
      "Monblan",
      "Everest — taxminan 8849 m.",
    ],
    [
      "Eng katta qit'a qaysi?",
      "Osiyo",
      "Afrika",
      "Yevropa",
      "Shimoliy Amerika",
      "Osiyo — maydoni va aholisi bo'yicha eng katta.",
    ],
    [
      "Ekvator Yerni qanday qismlarga bo'ladi?",
      "Shimoliy va Janubiy yarimsharga",
      "Sharqiy va G'arbiy yarimsharga",
      "Ikki qit'aga",
      "Uchta iqlim mintaqasiga",
      "Ekvator — 0° parallel.",
    ],
    [
      "Eng sovuq qit'a qaysi?",
      "Antarktida",
      "Avstraliya",
      "Shimoliy Amerika",
      "Yevropa",
      "Antarktida muzliklar bilan qoplangan.",
    ],
    [
      "Nil daryosi qaysi qit'ada oqadi?",
      "Afrika",
      "Osiyo",
      "Janubiy Amerika",
      "Yevropa",
      "Nil — Afrikadagi eng mashhur daryo.",
    ],
    [
      "Kompas strelkasi qaysi tomonni ko'rsatadi?",
      "Shimolni",
      "Janubni",
      "Sharqni",
      "G'arbni",
      "Magnit strelkasi Yerning magnit shimoliga qaraydi.",
    ],
    [
      "Orol dengizi qaysi mintaqada joylashgan?",
      "O'rta Osiyoda (O'zbekiston va Qozog'iston)",
      "Yevropada",
      "Afrikada",
      "Janubiy Amerikada",
      "Orol dengizi O'zbekiston va Qozog'iston hududida joylashgan.",
    ],
    [
      "Quyidagilardan qaysi biri okean emas?",
      "Kaspiy",
      "Tinch",
      "Atlantika",
      "Hind",
      "Kaspiy — dunyodagi eng katta ko'l (ba'zan dengiz deb ataladi).",
    ],
  ],
};

const TEACHERS = [
  {
    n: "Dilorom Karimova",
    s: "Matematika",
    role: "Matematika o'qituvchisi",
    y: 18,
  },
  {
    n: "Bobur Rahimov",
    s: "Informatika",
    role: "Informatika o'qituvchisi",
    y: 9,
  },
  { n: "Nilufar Saidova", s: "Ona tili", role: "Ona tili va adabiyot", y: 22 },
  { n: "Jasur Ergashev", s: "Tarix", role: "Tarix o'qituvchisi", y: 14 },
  {
    n: "Madina Aliyeva",
    s: "Ingliz tili",
    role: "Ingliz tili o'qituvchisi",
    y: 11,
  },
  { n: "Sherzod Qodirov", s: "Fizika", role: "Fizika o'qituvchisi", y: 16 },
  {
    n: "Zarina Yusupova",
    s: "Biologiya",
    role: "Biologiya o'qituvchisi",
    y: 12,
  },
  {
    n: "Otabek Nazarov",
    s: "Geografiya",
    role: "Geografiya o'qituvchisi",
    y: 8,
  },
  {
    n: "Gulnora Abdullayeva",
    s: "Boshlang'ich",
    role: "Boshlang'ich sinf o'qituvchisi",
    y: 25,
  },
  {
    n: "Rustam Tursunov",
    s: "Jismoniy tarbiya",
    role: "Jismoniy tarbiya",
    y: 13,
  },
  {
    n: "Feruza Ismoilova",
    s: "Ingliz tili",
    role: "Ingliz tili o'qituvchisi",
    y: 7,
  },
  {
    n: "Akmal Xolmatov",
    s: "Matematika",
    role: "Matematika o'qituvchisi",
    y: 10,
  },
];

const NEWS = [
  {
    id: 1,
    cat: "Tadbir",
    ico: "🎉",
    date: "2026-09-01",
    t: "Bilimlar kuni tantanali nishonlandi",
    ex: "Yangi o'quv yili 1-sentyabr kuni bayram ruhida boshlandi.",
    body: [
      "Maktabimiz hovlisida Bilimlar kuni munosabati bilan tantanali yig'in o'tkazildi. Birinchi sinf o'quvchilari ustozlari bilan birinchi qo'ng'iroqni chalishdi.",
      "Tadbirda o'quvchilar kontsert dasturi bilan chiqish qildilar, ota-onalar va mehmonlar tabrik so'zlari bilan murojaat etdilar.",
    ],
    c1: "#fbaf85",
    c2: "#d87d4a",
  },
  {
    id: 2,
    cat: "Olimpiada",
    ico: "🏆",
    date: "2026-11-15",
    t: "Matematika olimpiadasida yuqori natija",
    ex: "O'quvchilarimiz tuman bosqichida 1 va 2-o'rinlarni egalladi.",
    body: [
      "Fan olimpiadasi tuman bosqichida maktabimizning 9 nafar o'quvchisi ishtirok etib, uch nafari sovrinli o'rinlarni qo'lga kiritdi.",
      "G'oliblar viloyat bosqichiga yo'llanma oldilar. Ustozlarga va o'quvchilarga katta muvaffaqiyatlar tilaymiz!",
    ],
    c1: "#6dd5ed",
    c2: "#2193b0",
  },
  {
    id: 3,
    cat: "Sport",
    ico: "⚽",
    date: "2026-10-20",
    t: "Futbol musobaqasida g'alaba",
    ex: "Maktab terma jamoasi tuman birinchiligida oltin medalni qo'lga kiritdi.",
    body: [
      "Yakuniy o'yinda terma jamoamiz raqibini 3:1 hisobida mag'lub etdi.",
      "Murabbiy jamoaning inoqligi va qat'iyatini alohida qayd etdi. Tabriklaymiz, chempionlar!",
    ],
    c1: "#a8e063",
    c2: "#56ab2f",
  },
  {
    id: 4,
    cat: "Yangilik",
    ico: "💻",
    date: "2026-10-05",
    t: "Yangi kompyuter xonasi ochildi",
    ex: "30 o'rinli zamonaviy informatika xonasi foydalanishga topshirildi.",
    body: [
      "Yangi xonada zamonaviy kompyuterlar, interfaol doska va tezkor internet mavjud.",
      "Endi robototexnika va dasturlash to'garaklari yanada kengroq imkoniyatlarga ega bo'ladi.",
    ],
    c1: "#8e9eab",
    c2: "#3a4750",
  },
  {
    id: 5,
    cat: "Tadbir",
    ico: "📖",
    date: "2026-11-02",
    t: "Kitobxonlik haftaligi",
    ex: "Kutubxonada «Eng yaxshi kitobxon» tanlovi bo'lib o'tdi.",
    body: [
      "Hafta davomida o'quvchilar sevimli asarlari haqida taqdimotlar qildilar, kitob almashinuvi yarmarkasi tashkil etildi.",
      "G'oliblar kitob va esdalik sovg'alari bilan taqdirlandi.",
    ],
    c1: "#f6d365",
    c2: "#fda085",
  },
  {
    id: 6,
    cat: "Olimpiada",
    ico: "🧪",
    date: "2026-11-28",
    t: "Fan ko'rgazmasi: yosh kashfiyotchilar",
    ex: "5–11-sinf o'quvchilari o'z loyihalarini taqdim etishdi.",
    body: [
      "Ko'rgazmada fizika, biologiya va informatika yo'nalishlari bo'yicha 40 dan ortiq loyiha namoyish etildi.",
      "Eng yaxshi loyihalar muallifi bo'lgan o'quvchilar diplom bilan taqdirlandi.",
    ],
    c1: "#c471f5",
    c2: "#fa71cd",
  },
];

const GALLERY = [
  {
    ico: "🏫",
    cap: "Maktab binosi",
    c1: "#d87d4a",
    c2: "#fbaf85",
    cls: "wide",
  },
  { ico: "🔬", cap: "Fizika laboratoriyasi", c1: "#2193b0", c2: "#6dd5ed" },
  {
    ico: "⚽",
    cap: "Sport musobaqasi",
    c1: "#56ab2f",
    c2: "#a8e063",
    cls: "tall",
  },
  { ico: "🎭", cap: "Teatr to'garagi", c1: "#c471f5", c2: "#fa71cd" },
  { ico: "🎨", cap: "Tasviriy san'at", c1: "#f12711", c2: "#f5af19" },
  {
    ico: "🤖",
    cap: "Robototexnika",
    c1: "#434343",
    c2: "#7a7a7a",
    cls: "wide",
  },
  { ico: "📚", cap: "Kutubxona", c1: "#614385", c2: "#516395" },
  { ico: "🎓", cap: "Bitiruv kechasi", c1: "#0f2027", c2: "#2c5364" },
];

const CLASSES = [
  "1-A",
  "1-B",
  "2-A",
  "2-B",
  "3-A",
  "3-B",
  "4-A",
  "4-B",
  "5-A",
  "5-B",
  "6-A",
  "6-B",
  "7-A",
  "7-B",
  "8-A",
  "8-B",
  "9-A",
  "9-B",
  "10-A",
  "10-B",
  "11-A",
  "11-B",
];
const DAYS = [
  "Dushanba",
  "Seshanba",
  "Chorshanba",
  "Payshanba",
  "Juma",
  "Shanba",
];
const BELLS = [
  ["08:00", "08:45"],
  ["08:55", "09:40"],
  ["09:50", "10:35"],
  ["10:55", "11:40"],
  ["11:50", "12:35"],
  ["12:45", "13:30"],
];
const LESSON_POOL = [
  "Matematika",
  "Ona tili",
  "Tarix",
  "Ingliz tili",
  "Fizika",
  "Informatika",
  "Biologiya",
  "Geografiya",
  "Adabiyot",
  "Jismoniy tarbiya",
  "Tasviriy san'at",
  "Kimyo",
];

/* ---------------------------------------------------------
   3) UMUMIY YORDAMCHILAR
   --------------------------------------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* ruxsat yo'q */
    }
  },
  del(k) {
    try {
      localStorage.removeItem(k);
    } catch {
      /* */
    }
  },
};
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const initials = (n) =>
  n
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
const hashColor = (n) => {
  let h = 0;
  for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 360;
  return [`hsl(${h} 70% 55%)`, `hsl(${(h + 40) % 360} 75% 40%)`];
};
const fmtDate = (iso) => {
  const d = new Date(iso);
  const m = [
    "yanvar",
    "fevral",
    "mart",
    "aprel",
    "may",
    "iyun",
    "iyul",
    "avgust",
    "sentyabr",
    "oktyabr",
    "noyabr",
    "dekabr",
  ];
  return `${d.getDate()}-${m[d.getMonth()]}, ${d.getFullYear()}`;
};
const grade = (pct) => (pct >= 86 ? 5 : pct >= 71 ? 4 : pct >= 56 ? 3 : 2);
const gradeName = (g) =>
  ({ 5: "A'lo", 4: "Yaxshi", 3: "Qoniqarli", 2: "Qoniqarsiz" })[g];

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ---------------------------------------------------------
   4) BO'LIMLAR
   --------------------------------------------------------- */

/* Mavzu (kunduzgi / tungi) */
(function theme() {
  const saved = store.get("theme", null);
  const prefers =
    window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  const set = (t) => {
    document.documentElement.dataset.theme = t;
    store.set("theme", t);
  };
  set(saved || (prefers ? "dark" : "light"));
  $("#themeBtn").addEventListener("click", () => {
    set(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
})();

/* Maktab ma'lumotlarini sahifaga qo'yish */
(function fillSchool() {
  $$("[data-school]").forEach((el) => {
    const k = el.dataset.school;
    const map = {
      phoneLink: "tel:" + SCHOOL.phone.replace(/[^\d+]/g, ""),
      emailLink: "mailto:" + SCHOOL.email,
    };
    if (el.dataset.schoolAttr) el.setAttribute(el.dataset.schoolAttr, map[k]);
    else el.textContent = SCHOOL[k] ?? "";
  });
  $("#year").textContent = new Date().getFullYear();
})();

/* Header, menyu, progress, scroll-spy */
(function nav() {
  const header = $("#header"),
    nav = $("#nav"),
    burger = $("#burger"),
    top = $("#toTop"),
    prog = $("#progress");
  const links = $$("a", nav);
  const close = () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  };
  burger.addEventListener("click", () => {
    const o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
  });
  links.forEach((a) => a.addEventListener("click", close));
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  const onScroll = () => {
    const y = scrollY,
      h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("scrolled", y > 10);
    top.classList.toggle("show", y > 700);
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const targets = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (e.isIntersecting)
          links.forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === "#" + e.target.id,
            ),
          );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  targets.forEach((t) => spy.observe(t));
})();

/* Sahifa ochilganda paydo bo'lish animatsiyasi */
const revealObs =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              revealObs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12 },
      )
    : null;
const watchReveal = () =>
  $$(".reveal:not(.in)").forEach((el) =>
    revealObs ? revealObs.observe(el) : el.classList.add("in"),
  );
watchReveal();

/* Sanagichlar */
(function counters() {
  const obs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        obs.unobserve(e.target);
        const el = e.target,
          end = +el.dataset.count,
          suf = el.dataset.suffix || "",
          t0 = performance.now(),
          dur = 1600;
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur),
            v = Math.round(end * (1 - Math.pow(1 - p, 3)));
          el.textContent =
            v.toLocaleString("en").replace(/,/g, " ") + (p === 1 ? suf : "");
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    { threshold: 0.6 },
  );
  $$("[data-count]").forEach((el) => obs.observe(el));
})();

/* Modal */
const modal = {
  el: $("#modal"),
  body: $("#modalBody"),
  last: null,
  open(html) {
    this.last = document.activeElement;
    this.body.innerHTML = html;
    this.el.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modalX").focus();
  },
  close() {
    this.el.hidden = true;
    document.body.style.overflow = "";
    this.last && this.last.focus && this.last.focus();
  },
};
$("#modalX").addEventListener("click", () => modal.close());
modal.el.addEventListener("click", (e) => {
  if (e.target === modal.el) modal.close();
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.el.hidden) modal.close();
});

/* Fanlar */
(function subjects() {
  $("#subjectGrid").innerHTML = SUBJECTS.map(
    (s, i) => `
    <button class="subject reveal" style="--d:${i * 0.05}s" data-id="${s.id}">
      <span class="ico">${s.ico}</span><h4>${s.name}</h4><p>${s.desc}</p>
    </button>`,
  ).join("");
  $("#subjectGrid").addEventListener("click", (e) => {
    const b = e.target.closest(".subject");
    if (!b) return;
    $("#tests").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => quiz.start(b.dataset.id), 600);
  });
  watchReveal();
})();

/* O'qituvchilar */
(function teachers() {
  const subs = ["Hammasi", ...new Set(TEACHERS.map((t) => t.s))];
  let cur = "Hammasi";
  const chips = $("#teacherChips"),
    grid = $("#teacherGrid"),
    search = $("#teacherSearch"),
    empty = $("#teacherEmpty");
  chips.innerHTML = subs
    .map(
      (s) =>
        `<button class="chip${s === cur ? " on" : ""}" data-s="${esc(s)}">${esc(s)}</button>`,
    )
    .join("");
  const draw = () => {
    const q = search.value.trim().toLowerCase();
    const list = TEACHERS.filter(
      (t) =>
        (cur === "Hammasi" || t.s === cur) &&
        (t.n + " " + t.s + " " + t.role).toLowerCase().includes(q),
    );
    grid.innerHTML = list
      .map((t, i) => {
        const [c1, c2] = hashColor(t.n);
        return `<article class="teacher" style="animation-delay:${i * 0.04}s">
        <div class="avatar" style="--c1:${c1};--c2:${c2}">${initials(t.n)}</div>
        <h4>${esc(t.n)}</h4><p class="role">${esc(t.role)}</p><p class="exp">${t.y} yillik tajriba</p></article>`;
      })
      .join("");
    empty.hidden = list.length > 0;
  };
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    cur = b.dataset.s;
    $$(".chip", chips).forEach((c) => c.classList.toggle("on", c === b));
    draw();
  });
  search.addEventListener("input", draw);
  draw();
})();

/* Yangiliklar */
(function news() {
  const cats = ["Hammasi", ...new Set(NEWS.map((n) => n.cat))];
  let cur = "Hammasi";
  const chips = $("#newsChips"),
    grid = $("#newsGrid");
  chips.innerHTML = cats
    .map(
      (c) =>
        `<button class="chip${c === cur ? " on" : ""}" data-c="${c}">${c}</button>`,
    )
    .join("");
  const draw = () => {
    const list = NEWS.filter((n) => cur === "Hammasi" || n.cat === cur).sort(
      (a, b) => b.date.localeCompare(a.date),
    );
    grid.innerHTML = list
      .map(
        (n, i) => `
      <button class="news" data-id="${n.id}" style="animation-delay:${i * 0.05}s">
        <div class="news-img" style="--c1:${n.c1};--c2:${n.c2}">${n.ico}</div>
        <div class="news-body">
          <div class="news-meta"><b>${n.cat}</b><span>${fmtDate(n.date)}</span></div>
          <h4>${esc(n.t)}</h4><p>${esc(n.ex)}</p><span class="more">Batafsil →</span>
        </div></button>`,
      )
      .join("");
  };
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    cur = b.dataset.c;
    $$(".chip", chips).forEach((c) => c.classList.toggle("on", c === b));
    draw();
  });
  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".news");
    if (!b) return;
    const n = NEWS.find((x) => x.id === +b.dataset.id);
    modal.open(`<div class="m-img" style="--c1:${n.c1};--c2:${n.c2}">${n.ico}</div>
      <div class="m-body"><div class="news-meta"><b>${n.cat}</b><span>${fmtDate(n.date)}</span></div>
      <h3 id="modalTitle">${esc(n.t)}</h3>${n.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>`);
  });
  draw();
})();

/* Dars jadvali */
(function schedule() {
  const sel = $("#classSelect"),
    chips = $("#dayChips"),
    list = $("#schedList");
  sel.innerHTML = CLASSES.map((c) => `<option>${c}</option>`).join("");
  sel.value = store.get("class", "5-A");
  const todayIdx = (() => {
    const d = new Date().getDay();
    return d === 0 ? 0 : d - 1;
  })();
  let day = todayIdx;
  chips.innerHTML = DAYS.map(
    (d, i) =>
      `<button class="chip${i === day ? " on" : ""}" data-i="${i}">${d}</button>`,
  ).join("");

  // Namuna jadval: sinf va kun bo'yicha barqaror tasodifiy tanlov
  const seeded = (str) => {
    let h = 2166136261;
    for (const c of str) {
      h ^= c.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return () => (h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296;
  };
  const make = (cls, d) => {
    const r = seeded(cls + d);
    const n = parseInt(cls) <= 4 ? 4 : parseInt(cls) <= 8 ? 5 : 6;
    const pool = [...LESSON_POOL];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool
      .slice(0, n)
      .map((s, i) => ({
        s,
        room: 100 + Math.floor(r() * 30) + 1,
        t: BELLS[i],
      }));
  };
  const draw = () => {
    const rows = make(sel.value, day);
    const now = new Date(),
      cur = now.getHours() * 60 + now.getMinutes(),
      isToday = day === todayIdx;
    const mins = (s) => +s.slice(0, 2) * 60 + +s.slice(3);
    list.innerHTML = rows
      .map((l, i) => {
        const live = isToday && cur >= mins(l.t[0]) && cur <= mins(l.t[1]);
        return `<div class="lesson${live ? " now" : ""}" style="animation-delay:${i * 0.06}s"><span class="n">${i + 1}</span><span class="t">${l.t[0]} – ${l.t[1]}</span><span class="s">${l.s}${live ? " · hozir" : ""}</span><span class="r">${l.room}-xona</span></div>`;
      })
      .join("");
  };
  sel.addEventListener("change", () => {
    store.set("class", sel.value);
    draw();
  });
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    day = +b.dataset.i;
    $$(".chip", chips).forEach((c) => c.classList.toggle("on", c === b));
    draw();
  });
  draw();
})();

/* Galereya */
(function gallery() {
  const g = $("#galleryGrid");
  g.innerHTML = GALLERY.map(
    (s, i) => `
    <button class="shot ${s.cls || ""}" data-i="${i}" style="--c1:${s.c1};--c2:${s.c2}" aria-label="${esc(s.cap)}">
      <span>${s.ico}</span><em>${esc(s.cap)}</em></button>`,
  ).join("");
  g.addEventListener("click", (e) => {
    const b = e.target.closest(".shot");
    if (!b) return;
    const s = GALLERY[+b.dataset.i];
    modal.open(
      `<div class="m-img" style="--c1:${s.c1};--c2:${s.c2};height:340px;font-size:8rem">${s.ico}</div><div class="m-body"><h3 id="modalTitle">${esc(s.cap)}</h3><p>Bu yerga maktabingizning haqiqiy surati joylashtiriladi.</p></div>`,
    );
  });
})();

/* Aloqa formasi */
(function contact() {
  const f = $("#contactForm"),
    ok = $("#formOk");
  const rules = {
    name: (v) => v.trim().length >= 2 || "Ismingizni kiriting",
    contact: (v) =>
      /^(\+?\d[\d\s()-]{6,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/.test(v.trim()) ||
      "To'g'ri telefon yoki email kiriting",
    msg: (v) => v.trim().length >= 10 || "Kamida 10 ta belgi yozing",
  };
  const check = (el) => {
    const r = rules[el.name];
    if (!r) return true;
    const res = r(el.value),
      bad = res !== true;
    el.classList.toggle("invalid", bad);
    const err = el.parentElement.querySelector(".err");
    if (err) err.textContent = bad ? res : "";
    return !bad;
  };
  $$("input,textarea", f).forEach((el) =>
    el.addEventListener("blur", () => check(el)),
  );
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    ok.hidden = true;
    const fields = $$("input,textarea", f);
    if (!fields.map(check).every(Boolean)) {
      toast("Iltimos, maydonlarni to'g'ri to'ldiring");
      return;
    }
    const msgs = store.get("messages", []);
    msgs.push({
      ...Object.fromEntries(new FormData(f)),
      at: new Date().toISOString(),
    });
    store.set("messages", msgs);
    f.reset();
    ok.hidden = false;
    toast("Xabaringiz yuborildi ✅");
    // Haqiqiy yuborish uchun bu yerda fetch(...) bilan serverga jo'nating.
  });
})();

/* ---------------------------------------------------------
   5) TEST TIZIMI
   --------------------------------------------------------- */
const quiz = (() => {
  const el = {
    start: $("#qStart"),
    play: $("#qPlay"),
    end: $("#qEnd"),
    grid: $("#pickGrid"),
    best: $("#bestBox"),
    name: $("#playerName"),
    count: $("#qCount"),
    time: $("#qTime"),
    subj: $("#qSubj"),
    num: $("#qNum"),
    bar: $("#qBar"),
    text: $("#qText"),
    answers: $("#qAnswers"),
    explain: $("#qExplain"),
    next: $("#qNext"),
    score: $("#qScore"),
    timer: $("#qTimer"),
    ring: $("#qRing"),
    timerWrap: $("#qTimerWrap"),
    resPct: $("#resPct"),
    resRing: $("#resRing"),
    resGrade: $("#resGrade"),
    resTitle: $("#resTitle"),
    resMsg: $("#resMsg"),
    resRight: $("#resRight"),
    resWrong: $("#resWrong"),
    resTime: $("#resTime"),
    review: $("#resReview"),
    history: $("#history"),
    hBody: $("#historyBody"),
  };
  let S = null,
    tick = null;
  const CIRC = 97.4;

  const show = (which) => {
    ["start", "play", "end"].forEach((k) => (el[k].hidden = k !== which));
  };

  function drawMenu() {
    const best = store.get("best", {});
    el.grid.innerHTML = SUBJECTS.map(
      (s) => `
      <button class="pick" data-id="${s.id}">${best[s.id] != null ? `<span class="best">${best[s.id]}%</span>` : ""}
        <span class="ico">${s.ico}</span><b>${s.name}</b><small>${QUESTIONS[s.id].length} ta savol</small></button>`,
    ).join("");
    const vals = Object.values(best);
    el.best.textContent = vals.length
      ? `Eng yaxshi natijangiz: ${Math.max(...vals)}% · ${vals.length}/${SUBJECTS.length} fan sinab ko'rilgan`
      : "Hali test topshirmagansiz. Birinchi fanni tanlang! 🚀";
    drawHistory();
  }

  function drawHistory() {
    const h = store.get("history", []);
    el.history.hidden = !h.length;
    el.hBody.innerHTML = h
      .slice(0, 8)
      .map(
        (r) =>
          `<tr><td>${r.date}</td><td>${esc(r.name)}</td><td>${esc(r.subject)}</td><td>${r.right}/${r.total} (${r.pct}%)</td><td><span class="grade g${r.grade}">${r.grade}</span></td></tr>`,
      )
      .join("");
  }

  function start(id) {
    const subj = SUBJECTS.find((s) => s.id === id);
    if (!subj) return;
    const total = Math.min(+el.count.value, QUESTIONS[id].length);
    const qs = shuffle(QUESTIONS[id])
      .slice(0, total)
      .map((q) => {
        const opts = shuffle(q.slice(1, 5).map((t, i) => ({ t, ok: i === 0 })));
        return { q: q[0], opts, ex: q[5] || "", picked: null };
      });
    S = {
      id,
      subj,
      qs,
      i: 0,
      score: 0,
      limit: +el.time.value,
      left: 0,
      t0: Date.now(),
      name: el.name.value.trim(),
    };
    if (S.name) store.set("player", S.name);
    show("play");
    el.subj.textContent = subj.name;
    el.timerWrap.style.visibility = S.limit ? "visible" : "hidden";
    el.score.textContent = "0";
    render();
    $("#quiz").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function render() {
    const q = S.qs[S.i];
    el.num.textContent = `${S.i + 1}/${S.qs.length}`;
    el.bar.style.width = (S.i / S.qs.length) * 100 + "%";
    el.text.textContent = q.q;
    el.answers.innerHTML = q.opts
      .map(
        (o, i) =>
          `<button class="ans" data-i="${i}" style="animation-delay:${i * 0.05}s"><span class="k">${i + 1}</span><span>${esc(o.t)}</span></button>`,
      )
      .join("");
    el.explain.hidden = true;
    el.next.disabled = true;
    el.next.textContent =
      S.i === S.qs.length - 1 ? "Natijani ko'rish ✓" : "Keyingi savol →";
    startTimer();
  }

  function startTimer() {
    clearInterval(tick);
    if (!S.limit) return;
    S.left = S.limit;
    paintTimer();
    tick = setInterval(() => {
      S.left--;
      paintTimer();
      if (S.left <= 0) {
        clearInterval(tick);
        answer(-1);
      }
    }, 1000);
  }
  function paintTimer() {
    el.timer.textContent = S.left;
    el.ring.style.strokeDashoffset = CIRC * (1 - S.left / S.limit);
    el.ring.classList.toggle("low", S.left <= 5);
  }

  function answer(i) {
    const q = S.qs[S.i];
    if (q.picked !== null) return;
    clearInterval(tick);
    q.picked = i;
    const right = i >= 0 && q.opts[i].ok;
    if (right) S.score++;
    el.score.textContent = S.score;
    $$(".ans", el.answers).forEach((b, k) => {
      b.disabled = true;
      if (q.opts[k].ok) b.classList.add("right");
      else if (k === i) b.classList.add("wrong");
      else b.classList.add("dim");
    });
    const head =
      i < 0 ? "⏱ Vaqt tugadi. " : right ? "✅ To'g'ri! " : "❌ Noto'g'ri. ";
    el.explain.innerHTML = `<b>${head}</b>${esc(q.ex)}`;
    el.explain.hidden = false;
    el.next.disabled = false;
    el.next.focus({ preventScroll: true });
  }

  function next() {
    if (S.qs[S.i].picked === null) return;
    if (S.i < S.qs.length - 1) {
      S.i++;
      render();
    } else finish();
  }

  function finish() {
    clearInterval(tick);
    const total = S.qs.length,
      right = S.score,
      pct = Math.round((right / total) * 100),
      g = grade(pct);
    const secs = Math.round((Date.now() - S.t0) / 1000);
    el.bar.style.width = "100%";
    S.result = { pct, g, right, total };

    const best = store.get("best", {});
    const isBest = best[S.id] == null || pct > best[S.id];
    if (isBest) {
      best[S.id] = pct;
      store.set("best", best);
    }
    const hist = store.get("history", []);
    hist.unshift({
      date: new Date().toLocaleDateString("uz-UZ"),
      name: S.name || "Mehmon",
      subject: S.subj.name,
      right,
      total,
      pct,
      grade: g,
    });
    store.set("history", hist.slice(0, 30));

    show("end");
    el.resRing.style.setProperty("--p", 0);
    let p = 0;
    const step = () => {
      p = Math.min(pct, p + Math.max(1, pct / 40));
      el.resRing.style.setProperty("--p", p);
      el.resPct.textContent = Math.round(p) + "%";
      if (p < pct) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    el.resGrade.textContent = `${S.subj.name} · baho ${g} (${gradeName(g)})`;
    el.resTitle.textContent =
      pct >= 86
        ? "Ajoyib natija! 🎉"
        : pct >= 71
          ? "Yaxshi, davom eting! 👏"
          : pct >= 56
            ? "Yomon emas, yana urinib ko'ring 💪"
            : "Mashq qilish kerak 📖";
    el.resMsg.textContent = isBest
      ? "🏅 Bu shu fan bo'yicha sizning yangi eng yaxshi natijangiz!"
      : `Shu fandagi eng yaxshi natijangiz: ${best[S.id]}%.`;
    el.resRight.textContent = right;
    el.resWrong.textContent = total - right;
    el.resTime.textContent = secs;
    el.review.innerHTML = S.qs
      .map((q, n) => {
        const ok = q.picked >= 0 && q.opts[q.picked]?.ok,
          correct = q.opts.find((o) => o.ok).t;
        return `<div class="rev${ok ? "" : " bad"}"><b>${n + 1}. ${esc(q.q)}</b>
        ${ok ? `<span class="yes">✔ ${esc(correct)}</span>` : `<span class="no">✘ Sizning javobingiz: ${q.picked < 0 ? "vaqt tugadi" : esc(q.opts[q.picked].t)}</span><span class="yes">✔ To'g'ri javob: ${esc(correct)}</span>`}
        ${q.ex ? `<span>${esc(q.ex)}</span>` : ""}</div>`;
      })
      .join("");
    drawMenu();
    if (pct >= 86) confetti();
  }

  /* Sertifikat (canvas -> PNG) */
  function certificate() {
    if (!S || !S.result) return;
    const { pct, g, right, total } = S.result;
    const name =
      S.name ||
      el.name.value.trim() ||
      prompt("Sertifikat uchun ismingizni kiriting:") ||
      "O'quvchi";
    const c = document.createElement("canvas");
    c.width = 1400;
    c.height = 990;
    const x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = "#0e0e0e";
    x.fillRect(0, 0, c.width, 150);
    x.fillStyle = "#d87d4a";
    x.fillRect(0, 150, c.width, 10);
    x.strokeStyle = "#d87d4a";
    x.lineWidth = 4;
    x.strokeRect(36, 36, c.width - 72, c.height - 72);
    x.textAlign = "center";
    x.fillStyle = "#fff";
    x.font = "800 54px Arial";
    x.fillText("37-MAKTAB", c.width / 2, 92);
    x.font = "600 20px Arial";
    x.fillStyle = "#fbaf85";
    x.fillText("UMUMIY O'RTA TA'LIM MAKTABI", c.width / 2, 128);
    x.fillStyle = "#d87d4a";
    x.font = "700 22px Arial";
    x.fillText("S E R T I F I K A T", c.width / 2, 260);
    x.fillStyle = "#111";
    x.font = "800 70px Arial";
    x.fillText(name.toUpperCase(), c.width / 2, 390);
    x.fillStyle = "#d87d4a";
    x.fillRect(c.width / 2 - 160, 420, 320, 4);
    x.fillStyle = "#444";
    x.font = "400 32px Arial";
    x.fillText(
      `«${S.subj.name}» fanidan onlayn testni muvaffaqiyatli topshirdi`,
      c.width / 2,
      500,
    );
    x.font = "800 120px Arial";
    x.fillStyle = "#d87d4a";
    x.fillText(pct + "%", c.width / 2, 660);
    x.font = "600 30px Arial";
    x.fillStyle = "#111";
    x.fillText(
      `${right} / ${total} to'g'ri javob · Baho: ${g} (${gradeName(g)})`,
      c.width / 2,
      725,
    );
    x.font = "400 24px Arial";
    x.fillStyle = "#777";
    x.fillText(new Date().toLocaleDateString("uz-UZ"), c.width / 2, 860);
    x.fillText("37-maktab onlayn testlar platformasi", c.width / 2, 895);
    const a = document.createElement("a");
    a.download = `Sertifikat-${S.subj.name}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
    toast("Sertifikat yuklab olindi 🎓");
  }

  /* Konfetti */
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = document.createElement("canvas");
    Object.assign(cv.style, {
      position: "fixed",
      inset: 0,
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: 500,
    });
    cv.width = innerWidth;
    cv.height = innerHeight;
    document.body.appendChild(cv);
    const x = cv.getContext("2d"),
      cols = ["#d87d4a", "#fbaf85", "#fff", "#ffd166", "#06d6a0", "#118ab2"];
    const ps = Array.from({ length: 140 }, () => ({
      x: cv.width / 2,
      y: cv.height * 0.55,
      vx: (Math.random() - 0.5) * 18,
      vy: -Math.random() * 18 - 4,
      s: Math.random() * 8 + 4,
      c: cols[(Math.random() * cols.length) | 0],
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
    }));
    let f = 0;
    (function loop() {
      x.clearRect(0, 0, cv.width, cv.height);
      ps.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.45;
        p.vx *= 0.99;
        p.r += p.vr;
        x.save();
        x.translate(p.x, p.y);
        x.rotate(p.r);
        x.fillStyle = p.c;
        x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        x.restore();
      });
      if (++f < 150) requestAnimationFrame(loop);
      else cv.remove();
    })();
  }

  /* Hodisalar */
  el.grid.addEventListener("click", (e) => {
    const b = e.target.closest(".pick");
    if (b) start(b.dataset.id);
  });
  el.answers.addEventListener("click", (e) => {
    const b = e.target.closest(".ans");
    if (b) answer(+b.dataset.i);
  });
  el.next.addEventListener("click", next);
  $("#resAgain").addEventListener("click", () => start(S.id));
  $("#resMenu").addEventListener("click", () => {
    show("start");
    drawMenu();
    $("#quiz").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#resCert").addEventListener("click", certificate);
  $("#clearHistory").addEventListener("click", () => {
    if (confirm("Natijalar tarixi o'chirilsinmi?")) {
      store.del("history");
      store.del("best");
      drawMenu();
      toast("Tarix tozalandi");
    }
  });
  addEventListener("keydown", (e) => {
    if (el.play.hidden || !modal.el.hidden) return;
    if (/^[1-4]$/.test(e.key) && S.qs[S.i].picked === null) {
      const b = $$(".ans", el.answers)[+e.key - 1];
      if (b) answer(+e.key - 1);
    } else if (
      (e.key === "Enter" || e.key === "ArrowRight") &&
      !el.next.disabled &&
      document.activeElement !== el.next
    )
      next();
  });

  el.name.value = store.get("player", "");
  drawMenu();
  return { start };
})();
