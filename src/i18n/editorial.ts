import type { Lang } from "./index";

export type Editorial = {
  eyebrow: string; map: string; book: string; explore: string;
  stLabel: string; st: [string, string, string, string, string];
  factsLabel: string; factsTitle: string[]; minutes: string; para: string;
  rows: [string, string][];
};

// Statement reads: st[0] ● st[1] / st[2] ● st[3] / st[4]
export const EDITORIAL: Record<Lang, Editorial> = {
  en: {
    eyebrow: "Turkmen fortress · Khorezm · near Khiva", map: "See on map", book: "Book your visit", explore: "Explore experiences",
    stLabel: "Ulli Hovli in Khorezm", st: ["A living", "Turkmen", "fortress", "of", "the oasis"],
    factsLabel: "Ulli Hovli", factsTitle: ["Quick", "facts", "about", "the fortress"], minutes: "Half-day visit",
    para: "Ulli Hovli is a historic Turkmen fortress and cultural complex near Khiva. Behind its clay walls you can visit the museum, ride horses and camels, try archery, watch carpet weaving and blacksmiths, and share a Turkmen and Uzbek meal.",
    rows: [["Location", "Khorezm, near Khiva"], ["Entry", "100 000 UZS / person"], ["Inside", "Museum, yurts, workshops"], ["Stay", "Guesthouse rooms"]],
  },
  uz: {
    eyebrow: "Turkman qal'asi · Xorazm · Xiva yaqinida", map: "Xaritada ko'rish", book: "Tashrifni bron qilish", explore: "Tajribalar",
    stLabel: "Xorazmdagi Ulli Hovli", st: ["Vohaning", "tirik", "turkman", "qal'asi", "Ulli Hovli"],
    factsLabel: "Ulli Hovli", factsTitle: ["Qal'a", "haqida", "qisqa", "faktlar"], minutes: "Yarim kunlik sayohat",
    para: "Ulli Hovli — Xiva yaqinidagi tarixiy turkman qal'asi va madaniy majmua. Loy devorlar ortida muzey, ot va tuya minish, kamondan otish, gilam to'qish va temirchilik ustaxonalari hamda turkman va o'zbek taomlari sizni kutadi.",
    rows: [["Joylashuv", "Xorazm, Xiva yaqinida"], ["Kirish", "100 000 so'm / kishi"], ["Ichkarida", "Muzey, o'tovlar, ustaxonalar"], ["Tunash", "Mehmonxona xonalari"]],
  },
  ru: {
    eyebrow: "Туркменская крепость · Хорезм · у Хивы", map: "На карте", book: "Забронировать визит", explore: "Впечатления",
    stLabel: "Улли Ховли в Хорезме", st: ["Живая", "туркменская", "крепость", "среди", "оазиса"],
    factsLabel: "Улли Ховли", factsTitle: ["Кратко", "о", "крепости"], minutes: "Визит на полдня",
    para: "Улли Ховли — историческая туркменская крепость и культурный комплекс рядом с Хивой. За глиняными стенами — музей, верховая езда на лошадях и верблюдах, стрельба из лука, ковроткачество, кузница и туркменская и узбекская кухня.",
    rows: [["Где", "Хорезм, рядом с Хивой"], ["Вход", "100 000 сум / чел."], ["Внутри", "Музей, юрты, мастерские"], ["Ночлег", "Гостевой дом"]],
  },
  de: {
    eyebrow: "Turkmenische Festung · Choresm · bei Chiwa", map: "Auf der Karte", book: "Besuch buchen", explore: "Erlebnisse",
    stLabel: "Ulli Hovli in Choresm", st: ["Eine", "lebendige", "Festung", "in der", "Oase"],
    factsLabel: "Ulli Hovli", factsTitle: ["Fakten", "zur", "Festung"], minutes: "Halbtagesbesuch",
    para: "Ulli Hovli ist eine historische turkmenische Festung und Kulturanlage bei Chiwa. Hinter Lehmmauern warten Museum, Pferde- und Kamelreiten, Bogenschießen, Teppichweberei, Schmiede und turkmenisch-usbekische Küche.",
    rows: [["Ort", "Choresm, bei Chiwa"], ["Eintritt", "100 000 UZS / Person"], ["Innen", "Museum, Jurten, Werkstätten"], ["Übernachten", "Gästehaus"]],
  },
  fr: {
    eyebrow: "Forteresse turkmène · Khorezm · près de Khiva", map: "Voir sur la carte", book: "Réserver la visite", explore: "Expériences",
    stLabel: "Ulli Hovli au Khorezm", st: ["Une", "forteresse", "turkmène", "vivante", "de l'oasis"],
    factsLabel: "Ulli Hovli", factsTitle: ["L'essentiel", "sur la", "forteresse"], minutes: "Visite d'une demi-journée",
    para: "Ulli Hovli est une forteresse turkmène historique et un complexe culturel près de Khiva. Derrière ses murs d'argile : musée, balades à cheval et à dos de chameau, tir à l'arc, tissage de tapis, forge et cuisine turkmène et ouzbèke.",
    rows: [["Lieu", "Khorezm, près de Khiva"], ["Entrée", "100 000 UZS / pers."], ["À l'intérieur", "Musée, yourtes, ateliers"], ["Séjour", "Maison d'hôtes"]],
  },
  es: {
    eyebrow: "Fortaleza turcomana · Corasmia · cerca de Jiva", map: "Ver en el mapa", book: "Reservar visita", explore: "Experiencias",
    stLabel: "Ulli Hovli en Corasmia", st: ["Una", "fortaleza", "turcomana", "viva", "del oasis"],
    factsLabel: "Ulli Hovli", factsTitle: ["Datos", "de la", "fortaleza"], minutes: "Visita de medio día",
    para: "Ulli Hovli es una fortaleza turcomana histórica y complejo cultural cerca de Jiva. Tras sus muros de barro: museo, paseos a caballo y en camello, tiro con arco, tejido de alfombras, herrería y cocina turcomana y uzbeka.",
    rows: [["Lugar", "Corasmia, cerca de Jiva"], ["Entrada", "100 000 UZS / persona"], ["Dentro", "Museo, yurtas, talleres"], ["Alojamiento", "Casa de huéspedes"]],
  },
  tk: {
    eyebrow: "Türkmen galasy · Horezm · Hywanyň golaýynda", map: "Kartada görüň", book: "Saparyňyzy bron ediň", explore: "Tejribeleri öwreniň",
    stLabel: "Horezmdäki Ulli Hovli", st: ["Oazisiň", "janly", "bir", "türkmen", "galasy"],
    factsLabel: "Ulli Hovli", factsTitle: ["Gala", "barada", "gysgaça", "maglumatlar"], minutes: "Ýarym günlük sapar",
    para: "Ulli Hovli — Hywanyň golaýyndaky taryhy türkmen galasy we medeni toplumydyr. Onuň palçyk diwarlarynyň aňyrsynda muzeýe aýlanyp, atlara we düýelere münüp, ýaýdan atyp görüp, haly dokalyşyny we demirçileri synlap, şeýle hem türkmen we özbek tagamlaryndan dadyp bilersiňiz.",
    rows: [["Ýerleşýän ýeri", "Horezm, Hywanyň golaýynda"], ["Giriş", "100 000 UZS / adam başyna"], ["Içinde", "Muzeý, ak öýler, ussahanalar"], ["Galmak üçin", "Myhman jaýynyň otaglary"]],
  },
  tr: {
    eyebrow: "Türkmen kalesi · Khorezm · Khiva yakınında", map: "Haritada gör", book: "Ziyaretinizi ayırtın", explore: "Deneyimleri keşfedin",
    stLabel: "Khorezm'de Ulli Hovli", st: ["Vahanın", "yaşayan", "bir", "Türkmen", "kalesi"],
    factsLabel: "Ulli Hovli", factsTitle: ["Kale", "hakkında", "kısa", "bilgiler"], minutes: "Yarım günlük ziyaret",
    para: "Ulli Hovli, Khiva yakınlarında tarihi bir Türkmen kalesi ve kültür kompleksidir. Kil duvarlarının ardında müzeyi ziyaret edebilir, at ve develere binebilir, okçuluğu deneyebilir, halı dokuma ve demircileri izleyebilir, Türkmen ve Özbek yemeklerini paylaşabilirsiniz.",
    rows: [["Konum", "Khorezm, Khiva yakınında"], ["Giriş", "100 000 UZS / kişi"], ["İçeride", "Müze, yurtlar, atölyeler"], ["Konaklama", "Konukevi odaları"]],
  },
  ar: {
    eyebrow: "قلعة تركمانية · خوارزم · بالقرب من خيوة", map: "عرض على الخريطة", book: "احجز زيارتك", explore: "استكشف التجارب",
    stLabel: "أولي هوفلي في خوارزم", st: ["قلعة", "تركمانية", "حية", "في", "الواحة"],
    factsLabel: "أولي هوفلي", factsTitle: ["حقائق", "سريعة", "عن", "القلعة"], minutes: "زيارة نصف يوم",
    para: "أولي هوفلي هي قلعة تركمانية تاريخية ومجمع ثقافي بالقرب من خيوة. خلف جدرانها الطينية، يمكنك زيارة المتحف، وركوب الخيل والجمال، وتجربة الرماية بالقوس، ومشاهدة حياكة السجاد والحدادة، وتناول وجبة تركمانية وأوزبكية.",
    rows: [["الموقع", "خوارزم، بالقرب من خيوة"], ["الدخول", "100 000 UZS / شخص"], ["في الداخل", "متحف، خيام يورت، ورش عمل"], ["الإقامة", "غرف دار ضيافة"]],
  },
  zh: {
    eyebrow: "土库曼堡垒 · 花剌子模 · 希瓦附近", map: "在地图上查看", book: "预约参观", explore: "探索体验",
    stLabel: "花剌子模的乌利霍夫利", st: ["鲜活的", "土库曼", "堡垒", "屹立于", "绿洲之中"],
    factsLabel: "乌利霍夫利", factsTitle: ["关于", "堡垒的", "速览", "信息"], minutes: "半日游览",
    para: "乌利霍夫利是希瓦附近一座历史悠久的土库曼堡垒与文化综合体。在夯土城墙内，您可以参观博物馆、骑马和骆驼、体验射箭、观赏地毯编织与铁匠手艺，并享用土库曼与乌兹别克特色美食。",
    rows: [["位置", "花剌子模，希瓦附近"], ["门票", "100 000 UZS / 人"], ["内设", "博物馆、毡房、工坊"], ["住宿", "民宿客房"]],
  },
  ja: {
    eyebrow: "トルクメンの要塞 · ホラズム · ヒヴァ近郊", map: "地図で見る", book: "訪問を予約する", explore: "体験を見る",
    stLabel: "ホラズムのウッリ・ホヴリ", st: ["オアシスに", "息づく", "トルクメンの", "生きた", "要塞"],
    factsLabel: "ウッリ・ホヴリ", factsTitle: ["要塞に", "関する", "基本", "情報"], minutes: "半日観光",
    para: "ウッリ・ホヴリは、ヒヴァ近郊にある歴史的なトルクメンの要塞および文化複合施設です。土壁の内側では、博物館の見学、馬やラクダの乗馬、弓術体験、絨毯織りや鍛冶職人の見学、そしてトルクメン料理やウズベク料理の食事を楽しむことができます。",
    rows: [["場所", "ホラズム、ヒヴァ近郊"], ["入場料", "100 000 UZS / 人"], ["施設内", "博物館、ユルタ、工房"], ["宿泊", "ゲストハウス客室"]],
  },
  ko: {
    eyebrow: "투르크멘 요새 · 호레즘 · 히바 인근", map: "지도에서 보기", book: "방문 예약하기", explore: "체험 프로그램 살펴보기",
    stLabel: "호레즘의 울리 호블리", st: ["오아시스", "속에", "살아 숨 쉬는", "투르크멘", "요새"],
    factsLabel: "울리 호블리", factsTitle: ["요새에", "대한", "핵심", "정보"], minutes: "반나절 방문",
    para: "울리 호블리는 히바 인근에 위치한 역사적인 투르크멘 요새이자 문화 복합 단지입니다. 흙벽 너머에서는 박물관을 둘러보고, 말과 낙타를 타며, 활쏘기를 체험하고, 카펫 직조와 대장장이 작업을 관람하며 투르크멘과 우즈베크 전통 식사를 즐길 수 있습니다.",
    rows: [["위치", "호레즘, 히바 인근"], ["입장료", "100 000 UZS / 1인"], ["내부 시설", "박물관, 유르트, 공방"], ["숙박", "게스트하우스 객실"]],
  },
  it: {
    eyebrow: "Fortezza turkmena · Khorezm · vicino a Khiva", map: "Vedi sulla mappa", book: "Prenota la tua visita", explore: "Esplora le esperienze",
    stLabel: "Ulli Hovli nel Khorezm", st: ["Una viva", "fortezza", "turkmena", "dell'", "oasi"],
    factsLabel: "Ulli Hovli", factsTitle: ["Informazioni", "rapide", "sulla", "fortezza"], minutes: "Visita di mezza giornata",
    para: "Ulli Hovli è una storica fortezza turkmena e un complesso culturale vicino a Khiva. Dietro le sue mura d'argilla è possibile visitare il museo, andare a cavallo e a dorso di cammello, provare il tiro con l'arco, osservare la tessitura dei tappeti e i fabbri al lavoro, e condividere un pasto turkmeno e uzbeko.",
    rows: [["Posizione", "Khorezm, vicino a Khiva"], ["Ingresso", "100 000 UZS / persona"], ["All'interno", "Museo, yurte, laboratori"], ["Soggiorno", "Camere in guesthouse"]],
  },
  kk: {
    eyebrow: "Түрікмен қамалы · Хорезм · Хиуа маңында", map: "Картадан көру", book: "Сапарыңызды брондаңыз", explore: "Мүмкіндіктермен танысыңыз",
    stLabel: "Хорезмдегі Улли Ховли", st: ["Оазис", "аймағындағы", "тірі", "түрікмен", "қамалы"],
    factsLabel: "Улли Ховли", factsTitle: ["Қамал", "туралы", "қысқаша", "деректер"], minutes: "Жарты күндік сапар",
    para: "Улли Ховли — Хиуа маңындағы тарихи түрікмен қамалы және мәдени кешені. Оның саз балшықтан соғылған дуалдарының артында мұражайды аралап, ат пен түйеге мініп, садақ атып көруге, кілем тоқу мен темір ұсталарының өнерін тамашалауға, сондай-ақ түрікмен және өзбек тағамдарынан дәм татуға болады.",
    rows: [["Орналасқан жері", "Хорезм, Хиуа маңы"], ["Кіру билеті", "100 000 UZS / адам"], ["Ішінде", "Мұражай, киіз үйлер, шеберханалар"], ["Түнеу", "Қонақ үй бөлмелері"]],
  },
  hi: {
    eyebrow: "तुर्कमेन किला · खोरेज़्म · खीवा के पास", map: "मानचित्र पर देखें", book: "अपनी यात्रा बुक करें", explore: "अनुभव देखें",
    stLabel: "खोरेज़्म में उल्ली होवली", st: ["नखलिस्तान", "का", "एक जीवंत", "तुर्कमेन", "किला"],
    factsLabel: "उल्ली होवली", factsTitle: ["किले", "के बारे में", "संक्षिप्त", "तथ्य"], minutes: "आधे दिन की यात्रा",
    para: "उल्ली होवली खीवा के पास स्थित एक ऐतिहासिक तुर्कमेन किला और सांस्कृतिक परिसर है। इसकी मिट्टी की दीवारों के पीछे आप संग्रहालय देख सकते हैं, घोड़ों और ऊंटों की सवारी कर सकते हैं, तीरंदाजी आज़मा सकते हैं, कालीन बुनाई और लोहारों का काम देख सकते हैं, और तुर्कमेन व उज़्बेक भोजन का आनंद ले सकते हैं।",
    rows: [["स्थान", "खोरेज़्म, खीवा के पास"], ["प्रवेश", "100 000 UZS / व्यक्ति"], ["अंदर", "संग्रहालय, यर्ट, कार्यशालाएं"], ["ठहरना", "गेस्टहाउस के कमरे"]],
  },
  fa: {
    eyebrow: "قلعه ترکمن · خوارزم · نزدیک خیوه", map: "مشاهده روی نقشه", book: "رزرو بازدید", explore: "کشف تجربه‌ها",
    stLabel: "اولی حولی در خوارزم", st: ["یک قلعه", "زنده", "ترکمن", "در", "واحه"],
    factsLabel: "اولی حولی", factsTitle: ["حقایق", "کوتاه", "درباره", "قلعه"], minutes: "بازدید نیم‌روزه",
    para: "اولی حولی یک قلعه تاریخی ترکمن و مجموعه فرهنگی در نزدیکی خیوه است. در پشت دیوارهای گلی آن می‌توانید از موزه بازدید کنید، اسب‌سواری و شترسواری را تجربه کنید، تیراندازی با کمان را امتحان کنید، هنر قالی‌بافی و آهنگری را تماشا کنید و از یک وعده غذای سنتی ترکمنی و ازبکی لذت ببرید.",
    rows: [["موقعیت مکانی", "خوارزم، نزدیک خیوه"], ["ورودی", "100 000 UZS / person"], ["فضای داخلی", "موزه، یورت‌ها، کارگاه‌ها"], ["اقامت", "اتاق‌های مهمان‌پذیر"]],
  },
  pl: {
    eyebrow: "Turkmeńska twierdza · Chorezm · w pobliżu Chiwy", map: "Zobacz na mapie", book: "Zarezerwuj wizytę", explore: "Odkryj atrakcje",
    stLabel: "Ulli Hovli w Chorezmie", st: ["Żywa", "turkmeńska", "twierdza", "w", "oazie"],
    factsLabel: "Ulli Hovli", factsTitle: ["Najważniejsze", "fakty", "o", "twierdzy"], minutes: "Wizyta na pół dnia",
    para: "Ulli Hovli to historyczna turkmeńska twierdza i kompleks kulturowy w pobliżu Chiwy. Za jej glinianymi murami można zwiedzić muzeum, pojeździć konno i na wielbłądach, spróbować strzelania z łuku, przyjrzeć się tkaniu dywanów i pracy kowali oraz zjeść wspólny turkmeński i uzbecki posiłek.",
    rows: [["Lokalizacja", "Chorezm, w pobliżu Chiwy"], ["Wstęp", "100 000 UZS / osoba"], ["Wewnątrz", "Muzeum, jurty, warsztaty"], ["Nocleg", "Pokoje gościnne"]],
  },
  nl: {
    eyebrow: "Turkmeense vesting · Khorezm · nabij Khiva", map: "Bekijk op de kaart", book: "Boek je bezoek", explore: "Ontdek ervaringen",
    stLabel: "Ulli Hovli in Khorezm", st: ["Een levende", "Turkmeense", "vesting", "van", "de oase"],
    factsLabel: "Ulli Hovli", factsTitle: ["Snelle", "feiten", "over", "de vesting"], minutes: "Bezoek van een halve dag",
    para: "Ulli Hovli is een historische Turkmeense vesting en cultureel complex nabij Khiva. Achter de lemen muren kun je het museum bezoeken, paard- en kameelrijden, boogschieten uitproberen, tapijtwevers en smeden aan het werk zien en genieten van een Turkmeense en Oezbeekse maaltijd.",
    rows: [["Locatie", "Khorezm, nabij Khiva"], ["Toegang", "100 000 UZS / persoon"], ["Binnen", "Museum, joerten, werkplaatsen"], ["Verblijf", "Guesthousekamers"]],
  },
  pt: {
    eyebrow: "Fortaleza turcomena · Khorezm · perto de Khiva", map: "Ver no mapa", book: "Reserve a sua visita", explore: "Explorar experiências",
    stLabel: "Ulli Hovli em Khorezm", st: ["Uma fortaleza", "turcomena", "viva", "do", "oásis"],
    factsLabel: "Ulli Hovli", factsTitle: ["Fatos", "rápidos", "sobre", "a fortaleza"], minutes: "Visita de meio dia",
    para: "Ulli Hovli é uma histórica fortaleza turcomena e complexo cultural perto de Khiva. Por trás das suas muralhas de barro, é possível visitar o museu, andar a cavalo e de camelo, experimentar tiro com arco, assistir à tecelagem de tapetes e ao trabalho de ferreiros, e partilhar uma refeição turcomena e uzbeque.",
    rows: [["Localização", "Khorezm, perto de Khiva"], ["Entrada", "100 000 UZS / pessoa"], ["Interior", "Museu, iurtas, oficinas"], ["Alojamento", "Quartos em casa de hóspedes"]],
  },
  id: {
    eyebrow: "Benteng Turkmen · Khorezm · dekat Khiva", map: "Lihat di peta", book: "Pesan kunjungan Anda", explore: "Jelajahi pengalaman",
    stLabel: "Ulli Hovli di Khorezm", st: ["Benteng", "Turkmen", "hidup", "di", "oasis"],
    factsLabel: "Ulli Hovli", factsTitle: ["Fakta", "singkat", "tentang", "benteng"], minutes: "Kunjungan setengah hari",
    para: "Ulli Hovli adalah benteng bersejarah Turkmen dan kompleks budaya di dekat Khiva. Di balik dinding tanah liatnya, Anda dapat mengunjungi museum, menunggang kuda dan unta, mencoba memanah, menyaksikan penenunan karpet dan pandai besi, serta menikmati hidangan khas Turkmen dan Uzbek bersama.",
    rows: [["Lokasi", "Khorezm, dekat Khiva"], ["Tiket Masuk", "100 000 UZS / orang"], ["Di dalam", "Museum, yurt, lokakarya"], ["Menginap", "Kamar guesthouse"]],
  },
};
