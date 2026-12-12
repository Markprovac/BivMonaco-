const POINTS = [
  {
    "key": "p01",
    "x": 854,
    "y": 218,
    "name": "Sea Club aval",
    "number": 32,
    "color": "green",
    "lat": 43.747709,
    "lon": 7.434597
  },
  {
    "key": "p02",
    "x": 842,
    "y": 254,
    "name": "Larvotto promenade",
    "number": 46,
    "color": "green",
    "lat": 43.747023,
    "lon": 7.43426
  },
  {
    "key": "p03",
    "x": 792,
    "y": 310,
    "name": "Plage / Estoril",
    "number": 31,
    "color": "green",
    "lat": 43.745985,
    "lon": 7.432871
  },
  {
    "key": "p04",
    "x": 769,
    "y": 313,
    "name": "Repère sans nom – Larvotto",
    "number": null,
    "color": "green",
    "lat": 43.745949,
    "lon": 7.432235
  },
  {
    "key": "p05",
    "x": 640,
    "y": 365,
    "name": "Place des Moulins amont",
    "number": 33,
    "color": "green",
    "lat": 43.745066,
    "lon": 7.428665
  },
  {
    "key": "p06",
    "x": 742,
    "y": 375,
    "name": "Grimaldi Forum / Villa Sauber amont / Twiga",
    "number": 29,
    "color": "green",
    "lat": 43.744773,
    "lon": 7.43148
  },
  {
    "key": "p07",
    "x": 716,
    "y": 441,
    "name": "Repère sans nom – Grimaldi Forum",
    "number": null,
    "color": "green",
    "lat": 43.743518,
    "lon": 7.430753
  },
  {
    "key": "p08",
    "x": 598,
    "y": 529,
    "name": "Avenue des Moulins / Église Saint Charles",
    "number": 42,
    "color": "green",
    "lat": 43.741926,
    "lon": 7.427481
  },
  {
    "key": "p09",
    "x": 698,
    "y": 555,
    "name": "Repère sans nom – Spélugues",
    "number": null,
    "color": "green",
    "lat": 43.741324,
    "lon": 7.430239
  },
  {
    "key": "p10",
    "x": 507,
    "y": 591,
    "name": "Crémaillère",
    "number": 27,
    "color": "green",
    "lat": 43.740812,
    "lon": 7.424958
  },
  {
    "key": "p11",
    "x": 534,
    "y": 603,
    "name": "Repère sans nom – Monte-Carlo",
    "number": null,
    "color": "green",
    "lat": 43.740553,
    "lon": 7.425702
  },
  {
    "key": "p12",
    "x": 597,
    "y": 640,
    "name": "Place Casino",
    "number": 26,
    "color": "green",
    "lat": 43.739773,
    "lon": 7.427437
  },
  {
    "key": "p13",
    "x": 426,
    "y": 674,
    "name": "Repère sans nom – Monte-Carlo ouest",
    "number": null,
    "color": "green",
    "lat": 43.739281,
    "lon": 7.422709
  },
  {
    "key": "p14",
    "x": 541,
    "y": 692,
    "name": "Repère sans nom – Casino",
    "number": null,
    "color": "green",
    "lat": 43.738819,
    "lon": 7.425883
  },
  {
    "key": "p15",
    "x": 559,
    "y": 706,
    "name": "Repère sans nom – Casino est",
    "number": null,
    "color": "green",
    "lat": 43.73853,
    "lon": 7.426378
  },
  {
    "key": "p16",
    "x": 564,
    "y": 747,
    "name": "Tunnel du Grand Prix",
    "number": 44,
    "color": "green",
    "lat": 43.737729,
    "lon": 7.42651
  },
  {
    "key": "p17",
    "x": 619,
    "y": 752,
    "name": "Repère sans nom – bord de mer",
    "number": null,
    "color": "green",
    "lat": 43.737579,
    "lon": 7.428028
  },
  {
    "key": "p18",
    "x": 296,
    "y": 714,
    "name": "Gare SNCF intérieur – devant Office du Tourisme",
    "number": 39,
    "color": "green",
    "lat": 43.738631,
    "lon": 7.419113
  },
  {
    "key": "p19",
    "x": 317,
    "y": 720,
    "name": "Repère sans nom – gare",
    "number": null,
    "color": "green",
    "lat": 43.738495,
    "lon": 7.419692
  },
  {
    "key": "p20",
    "x": 306,
    "y": 723,
    "name": "Repère rouge – gare",
    "number": null,
    "color": "red",
    "lat": 43.738447,
    "lon": 7.419388
  },
  {
    "key": "p21",
    "x": 285,
    "y": 810,
    "name": "Bosio aval",
    "number": 5,
    "color": "green",
    "lat": 43.73678,
    "lon": 7.418795
  },
  {
    "key": "p22",
    "x": 314,
    "y": 819,
    "name": "Repère sans nom – Bosio",
    "number": null,
    "color": "green",
    "lat": 43.736577,
    "lon": 7.419595
  },
  {
    "key": "p23",
    "x": 386,
    "y": 806,
    "name": "Repère sans nom – Kennedy ouest",
    "number": null,
    "color": "green",
    "lat": 43.736759,
    "lon": 7.421585
  },
  {
    "key": "p24",
    "x": 429,
    "y": 804,
    "name": "Kennedy",
    "number": 24,
    "color": "green",
    "lat": 43.736755,
    "lon": 7.422773
  },
  {
    "key": "p25",
    "x": 383,
    "y": 876,
    "name": "Princesse Antoinette",
    "number": 16,
    "color": "green",
    "lat": 43.735404,
    "lon": 7.421492
  },
  {
    "key": "p26",
    "x": 703,
    "y": 891,
    "name": "Gare Maritime",
    "number": 40,
    "color": "green",
    "lat": 43.7348,
    "lon": 7.430328
  },
  {
    "key": "p27",
    "x": 228,
    "y": 917,
    "name": "Couloir Gare",
    "number": 43,
    "color": "green",
    "lat": 43.734759,
    "lon": 7.417205
  },
  {
    "key": "p28",
    "x": 148,
    "y": 966,
    "name": "Villa Paloma",
    "number": 6,
    "color": "green",
    "lat": 43.733887,
    "lon": 7.414988
  },
  {
    "key": "p29",
    "x": 262,
    "y": 1013,
    "name": "Repère sans nom – Jardin Exotique",
    "number": null,
    "color": "green",
    "lat": 43.732864,
    "lon": 7.41813
  },
  {
    "key": "p30",
    "x": 342,
    "y": 986,
    "name": "Honoré II",
    "number": 8,
    "color": "green",
    "lat": 43.733309,
    "lon": 7.420343
  },
  {
    "key": "p31",
    "x": 292,
    "y": 1050,
    "name": "Repère sans nom – Condamine",
    "number": null,
    "color": "green",
    "lat": 43.732117,
    "lon": 7.418953
  },
  {
    "key": "p32",
    "x": 329,
    "y": 1037,
    "name": "Repère sans nom – Condamine est",
    "number": null,
    "color": "green",
    "lat": 43.732333,
    "lon": 7.419977
  },
  {
    "key": "p33",
    "x": 434,
    "y": 1015,
    "name": "Repère sans nom – port",
    "number": null,
    "color": "green",
    "lat": 43.732657,
    "lon": 7.42288
  },
  {
    "key": "p34",
    "x": 449,
    "y": 1031,
    "name": "Repère sans nom – port sud",
    "number": null,
    "color": "green",
    "lat": 43.732332,
    "lon": 7.423292
  },
  {
    "key": "p35",
    "x": 534,
    "y": 1070,
    "name": "Repère sans nom – Monaco-Ville",
    "number": null,
    "color": "green",
    "lat": 43.731492,
    "lon": 7.425634
  },
  {
    "key": "p36",
    "x": 606,
    "y": 1060,
    "name": "Parking des Pêcheurs (2e étage)",
    "number": 41,
    "color": "green",
    "lat": 43.731616,
    "lon": 7.427624
  },
  {
    "key": "p37",
    "x": 108,
    "y": 1089,
    "name": "Gare routière des Salines",
    "number": 35,
    "color": "green",
    "lat": 43.73154,
    "lon": 7.413866
  },
  {
    "key": "p38",
    "x": 268,
    "y": 1125,
    "name": "Port de Fontvieille",
    "number": 3,
    "color": "green",
    "lat": 43.730685,
    "lon": 7.418279
  },
  {
    "key": "p39",
    "x": 259,
    "y": 1136,
    "name": "Albert II",
    "number": 1,
    "color": "green",
    "lat": 43.73048,
    "lon": 7.418029
  },
  {
    "key": "p40",
    "x": 212,
    "y": 1191,
    "name": "Repère gris – Fontvieille nord",
    "number": null,
    "color": "gray",
    "lat": 43.729459,
    "lon": 7.416723
  },
  {
    "key": "p41",
    "x": 151,
    "y": 1303,
    "name": "Stade Louis II",
    "number": 4,
    "color": "green",
    "lat": 43.727346,
    "lon": 7.415022
  },
  {
    "key": "p42",
    "x": 351,
    "y": 1300,
    "name": "Repère gris – Fontvieille sud",
    "number": null,
    "color": "gray",
    "lat": 43.727209,
    "lon": 7.420546
  }
];
const CAL = [[-9.764922553518501e-07, 2.76180684336535e-05], [-1.9400861156246285e-05, -1.466961134684308e-07], [43.752772676917154, 7.411042710600901]];
