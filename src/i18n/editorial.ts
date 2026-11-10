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
};
