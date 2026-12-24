(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  // Orden exacto de las 54 paradas (QR 0 .. 53)
      var RUTAS = [
  {
    f: "index.html",
    t: {
      "de": "Startseite",
      "en": "Home",
      "es": "Inicio",
      "fr": "Accueil",
      "it": "Inizio"
    }
  },
  {
    f: "vitrina1.html",
    t: {
      "de": "Regal 1 · Die Schriftträger der Antike",
      "en": "Shelf 1 · What the ancients wrote on",
      "es": "Librero 1 · Los soportes de la antigüedad",
      "fr": "Étagère 1 · Les supports de l'Antiquité",
      "it": "Scaffale 1 · I supporti dell'antichità"
    }
  },
  {
    f: "vitrina2.html",
    t: {
      "de": "Modell 1 · Die Bundeslade",
      "en": "Model 1 · The Ark of the Covenant",
      "es": "Maqueta 1 · El Arca del Pacto",
      "fr": "Maquette 1 · L'Arche d'Alliance",
      "it": "Modello 1 · L'Arca dell'Alleanza"
    }
  },
  {
    f: "vitrina3.html",
    t: {
      "de": "Modell 2 · Die Stiftshütte",
      "en": "Model 2 · The Tabernacle",
      "es": "Maqueta 2 · El Tabernáculo",
      "fr": "Maquette 2 · Le Tabernacle",
      "it": "Modello 2 · Il Tabernacolo"
    }
  },
  {
    f: "vitrina4.html",
    t: {
      "de": "Regal 2 · Das Pergament",
      "en": "Shelf 2 · Parchment",
      "es": "Librero 2 · El Pergamino",
      "fr": "Étagère 2 · Le Parchemin",
      "it": "Scaffale 2 · La Pergamena"
    }
  },
  {
    f: "vitrina5.html",
    t: {
      "de": "Vitrine 1 · Die Tora",
      "en": "Case 1 · The Torah",
      "es": "Vitrina 1 · La Torá",
      "fr": "Vitrine 1 · La Torah",
      "it": "Vetrina 1 · La Torà"
    }
  },
  {
    f: "vitrina6.html",
    t: {
      "de": "Vitrine 2a · Der Tanach und die jüdische Überlieferung",
      "en": "Case 2a · The Tanakh and the Jewish tradition",
      "es": "Vitrina 2a · El Tanaj y la tradición judía",
      "fr": "Vitrine 2a · Le Tanakh et la tradition juive",
      "it": "Vetrina 2a · Il Tanak e la tradizione ebraica"
    }
  },
  {
    f: "vitrina7.html",
    t: {
      "de": "Modell 3 · Der Tempel Salomos",
      "en": "Model 3 · Solomon's Temple",
      "es": "Maqueta 3 · El Templo de Salomón",
      "fr": "Maquette 3 · Le Temple de Salomon",
      "it": "Modello 3 · Il Tempio di Salomone"
    }
  },
  {
    f: "vitrina8.html",
    t: {
      "de": "Vitrine 3b · Die Jünemann-Bibel",
      "en": "Case 3b · The Jünemann Bible",
      "es": "Vitrina 3b · La Biblia de Jünemann",
      "fr": "Vitrine 3b · La Bible de Jünemann",
      "it": "Vetrina 3b · La Bibbia di Jünemann"
    }
  },
  {
    f: "vitrina9.html",
    t: {
      "de": "Vitrine 4 · Die Hexapla des Origenes",
      "en": "Case 4 · Origen's Hexapla",
      "es": "Vitrina 4 · La Hexapla de Orígenes",
      "fr": "Vitrine 4 · Les Hexaples d'Origène",
      "it": "Vetrina 4 · L'Esapla di Origene"
    }
  },
  {
    f: "vitrina10.html",
    t: {
      "de": "Vitrine 5a · Das Neue Testament auf Syrisch und die Peschitta",
      "en": "Case 5a · The New Testament in Syriac and the Peshitta",
      "es": "Vitrina 5a · El Nuevo Testamento en siríaco y la Peshitta",
      "fr": "Vitrine 5a · Le Nouveau Testament en syriaque et la Peshitta",
      "it": "Vetrina 5a · Il Nuovo Testamento in siriaco e la Peshitta"
    }
  },
  {
    f: "vitrina11.html",
    t: {
      "de": "Vitrine 5b · Der Codex Amiatinus",
      "en": "Case 5b · The Codex Amiatinus",
      "es": "Vitrina 5b · El Códice Amiatino",
      "fr": "Vitrine 5b · Le Codex Amiatinus",
      "it": "Vetrina 5b · Il Codice Amiatino"
    }
  },
  {
    f: "vitrina12.html",
    t: {
      "de": "Vitrine 6 · Der Beatus von Liébana",
      "en": "Case 6 · The Beatus of Liébana",
      "es": "Vitrina 6 · El Beato de Liébana",
      "fr": "Vitrine 6 · Le Beatus de Liébana",
      "it": "Vetrina 6 · Il Beato di Liébana"
    }
  },
  {
    f: "vitrina13.html",
    t: {
      "de": "Vitrine 7 · Die Bibel des heiligen Ludwig",
      "en": "Case 7 · The Bible of Saint Louis",
      "es": "Vitrina 7 · La Biblia de San Luis",
      "fr": "Vitrine 7 · La Bible de Saint Louis",
      "it": "Vetrina 7 · La Bibbia di San Luigi"
    }
  },
  {
    f: "vitrina14.html",
    t: {
      "de": "Regal 3a · Die alfonsinische Bibel",
      "en": "Shelf 3a · The Alfonsine Bible",
      "es": "Librero 3a · La Biblia Alfonsina",
      "fr": "Étagère 3a · La Bible alphonsine",
      "it": "Scaffale 3a · La Bibbia alfonsina"
    }
  },
  {
    f: "vitrina15.html",
    t: {
      "de": "Regal 3b · Die Bibel des Herzogs von Alba",
      "en": "Shelf 3b · The Duke of Alba Bible",
      "es": "Librero 3b · La Biblia del Duque de Alba",
      "fr": "Étagère 3b · La Bible du duc d'Albe",
      "it": "Scaffale 3b · La Bibbia del duca d'Alba"
    }
  },
  {
    f: "vitrina16.html",
    t: {
      "de": "Regal 4 · Die Biblia Pauperum",
      "en": "Shelf 4 · The Biblia Pauperum",
      "es": "Librero 4 · La Biblia Pauperum",
      "fr": "Étagère 4 · La Biblia Pauperum",
      "it": "Scaffale 4 · La Biblia Pauperum"
    }
  },
  {
    f: "vitrina17.html",
    t: {
      "de": "Vitrine 8 · Der anglo-katalanische Psalter",
      "en": "Case 8 · The Anglo-Catalan Psalter",
      "es": "Vitrina 8 · El Salterio Anglocatalán",
      "fr": "Vitrine 8 · Le Psautier anglo-catalan",
      "it": "Vetrina 8 · Il Salterio anglocatalano"
    }
  },
  {
    f: "vitrina18.html",
    t: {
      "de": "Vitrine 9 · Die Bibel von Neapel",
      "en": "Case 9 · The Naples Bible",
      "es": "Vitrina 9 · La Biblia de Nápoles",
      "fr": "Vitrine 9 · La Bible de Naples",
      "it": "Vetrina 9 · La Bibbia di Napoli"
    }
  },
  {
    f: "vitrina19.html",
    t: {
      "de": "Vitrine 10 · Die Gutenberg-Bibel",
      "en": "Case 10 · The Gutenberg Bible",
      "es": "Vitrina 10 · La Biblia de Gutenberg",
      "fr": "Vitrine 10 · La Bible de Gutenberg",
      "it": "Vetrina 10 · La Bibbia di Gutenberg"
    }
  },
  {
    f: "vitrina20.html",
    t: {
      "de": "Vitrine 11 · Die Großen Stunden der Anne de Bretagne",
      "en": "Case 11 · The Great Hours of Anne of Brittany",
      "es": "Vitrina 11 · Las Grandes Horas de Ana de Bretaña",
      "fr": "Vitrine 11 · Les Grandes Heures d'Anne de Bretagne",
      "it": "Vetrina 11 · Le Grandi Ore di Anna di Bretagna"
    }
  },
  {
    f: "vitrina21.html",
    t: {
      "de": "Vitrine 12 · Die Complutensische Polyglotte",
      "en": "Case 12 · The Complutensian Polyglot Bible",
      "es": "Vitrina 12 · La Biblia Políglota Complutense",
      "fr": "Vitrine 12 · La Bible polyglotte d'Alcalá",
      "it": "Vetrina 12 · La Bibbia Poliglotta Complutense"
    }
  },
  {
    f: "vitrina22.html",
    t: {
      "de": "Vitrine 13 · Das Neue Testament des Erasmus",
      "en": "Case 13 · Erasmus's New Testament",
      "es": "Vitrina 13 · El Nuevo Testamento de Erasmo",
      "fr": "Vitrine 13 · Le Nouveau Testament d'Érasme",
      "it": "Vetrina 13 · Il Nuovo Testamento di Erasmus"
    }
  },
  {
    f: "vitrina23.html",
    t: {
      "de": "Vitrine 14 · Die Lutherbibel",
      "en": "Case 14 · Luther's Bible",
      "es": "Vitrina 14 · La Biblia de Lutero",
      "fr": "Vitrine 14 · La Bible de Luther",
      "it": "Vetrina 14 · La Bibbia di Lutero"
    }
  },
  {
    f: "vitrina24.html",
    t: {
      "de": "Vitrine 15 · Das Leben Christi",
      "en": "Case 15 · The Life of Christ",
      "es": "Vitrina 15 · La vida de Cristo",
      "fr": "Vitrine 15 · La vie du Christ",
      "it": "Vetrina 15 · La vita di Cristo"
    }
  },
  {
    f: "vitrina25.html",
    t: {
      "de": "Vitrine 15a · Die Vita Christi des Montesino",
      "en": "Case 15a · Montesino's Vita Christi",
      "es": "Vitrina 15a · El Vita Christi de Montesino",
      "fr": "Vitrine 15a · La Vita Christi de Montesino",
      "it": "Vetrina 15a · La Vita Christi di Montesino"
    }
  },
  {
    f: "vitrina26.html",
    t: {
      "de": "Vitrine 15b · Das Leben und die Wunder Jesu Christi",
      "en": "Case 15b · The Life and Miracles of Jesus Christ",
      "es": "Vitrina 15b · La Vida y los milagros de Jesucristo",
      "fr": "Vitrine 15b · La Vie et les miracles de Jésus-Christ",
      "it": "Vetrina 15b · La Vita e i miracoli di Gesù Cristo"
    }
  },
  {
    f: "vitrina27.html",
    t: {
      "de": "Vitrine 15c · Das Leben unseres Herrn Jesus Christus",
      "en": "Case 15c · The Life of Our Lord Jesus Christ",
      "es": "Vitrina 15c · La Vida de Nuestro Señor Jesucristo",
      "fr": "Vitrine 15c · La Vie de Notre-Seigneur Jésus-Christ",
      "it": "Vetrina 15c · La Vita di Nostro Signore Gesù Cristo"
    }
  },
  {
    f: "vitrina28.html",
    t: {
      "de": "Vitrine 16 · Die English Hexapla",
      "en": "Case 16 · The English Hexapla",
      "es": "Vitrina 16 · La English Hexapla",
      "fr": "Vitrine 16 · L'English Hexapla",
      "it": "Vetrina 16 · L'English Hexapla"
    }
  },
  {
    f: "vitrina29.html",
    t: {
      "de": "Vitrine 17a · Das Neue Testament des Enzinas",
      "en": "Case 17a · Enzinas's New Testament",
      "es": "Vitrina 17a · El Nuevo Testamento de Enzinas",
      "fr": "Vitrine 17a · Le Nouveau Testament d'Enzinas",
      "it": "Vetrina 17a · Il Nuovo Testamento di Enzinas"
    }
  },
  {
    f: "vitrina30.html",
    t: {
      "de": "Vitrine 17b · Die Bibel von Ferrara",
      "en": "Case 17b · The Ferrara Bible",
      "es": "Vitrina 17b · La Biblia de Ferrara",
      "fr": "Vitrine 17b · La Bible de Ferrare",
      "it": "Vetrina 17b · La Bibbia di Ferrara"
    }
  },
  {
    f: "vitrina31.html",
    t: {
      "de": "Vitrine 17c · Das Neue Testament des Pérez de Pineda",
      "en": "Case 17c · Pérez de Pineda's New Testament",
      "es": "Vitrina 17c · El Nuevo Testamento de Pérez de Pineda",
      "fr": "Vitrine 17c · Le Nouveau Testament de Pérez de Pineda",
      "it": "Vetrina 17c · Il Nuovo Testamento di Pérez de Pineda"
    }
  },
  {
    f: "vitrina32.html",
    t: {
      "de": "Vitrine 17d · Das Römische Brevier",
      "en": "Case 17d · The Roman Breviary",
      "es": "Vitrina 17d · El Breviario Romano",
      "fr": "Vitrine 17d · Le Bréviaire romain",
      "it": "Vetrina 17d · Il Breviario Romano"
    }
  },
  {
    f: "vitrina33.html",
    t: {
      "de": "Vitrine 17e · Die Evangelien des Juan de Valdés",
      "en": "Case 17e · Juan de Valdés's Gospels",
      "es": "Vitrina 17e · Los Evangelios de Juan de Valdés",
      "fr": "Vitrine 17e · Les Évangiles de Juan de Valdés",
      "it": "Vetrina 17e · I Vangeli di Juan de Valdés"
    }
  },
  {
    f: "vitrina34.html",
    t: {
      "de": "Vitrine 18a · Die Bärenbibel",
      "en": "Case 18a · The Bear Bible",
      "es": "Vitrina 18a · La Biblia del Oso",
      "fr": "Vitrine 18a · La Bible de l'Ours",
      "it": "Vetrina 18a · La Bibbia dell'Orso"
    }
  },
  {
    f: "vitrina35.html",
    t: {
      "de": "Vitrine 18b · Die Krugbibel",
      "en": "Case 18b · The Pitcher Bible",
      "es": "Vitrina 18b · La Biblia del Cántaro",
      "fr": "Vitrine 18b · La Bible de la Cruche",
      "it": "Vetrina 18b · La Bibbia della Brocca"
    }
  },
  {
    f: "vitrina36.html",
    t: {
      "de": "Vitrine 19 · Die Bibel des Paters Scío",
      "en": "Case 19 · Father Scío's Bible",
      "es": "Vitrina 19 · La Biblia del padre Scío",
      "fr": "Vitrine 19 · La Bible du père Scío",
      "it": "Vetrina 19 · La Bibbia del padre Scío"
    }
  },
  {
    f: "vitrina37.html",
    t: {
      "de": "Vitrine 20 · Die Bibel von Torres Amat",
      "en": "Case 20 · The Torres Amat Bible",
      "es": "Vitrina 20 · La Biblia de Torres Amat",
      "fr": "Vitrine 20 · La Bible de Torres Amat",
      "it": "Vetrina 20 · La Bibbia di Torres Amat"
    }
  },
  {
    f: "vitrina38.html",
    t: {
      "de": "Vitrine 21 · Die Vence-Bibel von Galván",
      "en": "Case 21 · Galván's Vence Bible",
      "es": "Vitrina 21 · La Biblia de Vence, de Galván",
      "fr": "Vitrine 21 · La Bible de Vence, de Galván",
      "it": "Vetrina 21 · La Bibbia di Vence, di Galván"
    }
  },
  {
    f: "vitrina39.html",
    t: {
      "de": "Vitrine 22 · Das Heilige Land",
      "en": "Case 22 · The Holy Land",
      "es": "Vitrina 22 · La Tierra Santa",
      "fr": "Vitrine 22 · La Terre Sainte",
      "it": "Vetrina 22 · La Terra Santa"
    }
  },
  {
    f: "vitrina40.html",
    t: {
      "de": "Vitrine 23 · Die sechs des zwanzigsten Jahrhunderts",
      "en": "Case 23 · The six of the twentieth century",
      "es": "Vitrina 23 · Las seis del siglo veinte",
      "fr": "Vitrine 23 · Les six du vingtième siècle",
      "it": "Vetrina 23 · Le sei del Novecento"
    }
  },
  {
    f: "vitrina41.html",
    t: {
      "de": "Vitrine 24 a y b · Kupfer und Holz",
      "en": "Case 24 a y b · Copper and wood",
      "es": "Vitrina 24 a y b · El cobre y la madera",
      "fr": "Vitrine 24 a y b · Le cuivre et le bois",
      "it": "Vetrina 24 a y b · Il rame e il legno"
    }
  },
  {
    f: "vitrina42.html",
    t: {
      "de": "Vitrine 25a · Die Linie. Schnorr von Carolsfeld",
      "en": "Case 25a · The line. Schnorr von Carolsfeld",
      "es": "Vitrina 25a · La línea. Schnorr von Carolsfeld",
      "fr": "Vitrine 25a · La ligne. Schnorr von Carolsfeld",
      "it": "Vetrina 25a · La linea. Schnorr von Carolsfeld"
    }
  },
  {
    f: "vitrina43.html",
    t: {
      "de": "Vitrine 25b · Der Fleck. Die Dalí-Bibel",
      "en": "Case 25b · The stain. Dalí's Bible",
      "es": "Vitrina 25b · La mancha. La Biblia de Dalí",
      "fr": "Vitrine 25b · La tache. La Bible de Dalí",
      "it": "Vetrina 25b · La macchia. La Bibbia di Dalí"
    }
  },
  {
    f: "vitrina44.html",
    t: {
      "de": "Regal 5 · Die Sprachen Mexikos",
      "en": "Shelf 5 · The languages of Mexico",
      "es": "Librero 5 · Las lenguas de México",
      "fr": "Étagère 5 · Les langues du Mexique",
      "it": "Scaffale 5 · Le lingue del Messico"
    }
  },
  {
    f: "vitrina45.html",
    t: {
      "de": "Regal 6 · Die Kinderabteilung",
      "en": "Shelf 6 · The children's section",
      "es": "Librero 6 · La sección infantil",
      "fr": "Étagère 6 · La section enfantine",
      "it": "Scaffale 6 · La sezione per bambini"
    }
  },
  {
    f: "vitrina46.html",
    t: {
      "de": "Vitrine 26 · Die Miniaturbibeln",
      "en": "Case 26 · Miniature Bibles",
      "es": "Vitrina 26 · Las Biblias miniatura",
      "fr": "Vitrine 26 · Les Bibles miniatures",
      "it": "Vetrina 26 · Le Bibbie in miniatura"
    }
  },
  {
    f: "vitrina47.html",
    t: {
      "de": "Tisch 1 · Die Bibel auf Mikrofilm",
      "en": "Table 1 · The Bible on microfilm",
      "es": "Mesa 1 · La Biblia en microfilm",
      "fr": "Table 1 · La Bible sur microfilm",
      "it": "Tavolo 1 · La Bibbia su microfilm"
    }
  },
  {
    f: "vitrina48.html",
    t: {
      "de": "Pult 1 · Die Bibel in Blindenschrift",
      "en": "Lectern 1 · The Bible in Braille",
      "es": "Atril 1 · La Biblia en Braille",
      "fr": "Pupitre 1 · La Bible en braille",
      "it": "Leggio 1 · La Bibbia in braille"
    }
  },
  {
    f: "vitrina49.html",
    t: {
      "de": "Regal 7 · Die digitalen Bibeln",
      "en": "Shelf 7 · The digital Bibles",
      "es": "Librero 7 · Las Biblias digitales",
      "fr": "Étagère 7 · Les Bibles numériques",
      "it": "Scaffale 7 · Le Bibbie digitali"
    }
  },
  {
    f: "vitrina50.html",
    t: {
      "de": "Vitrine 27a · Die Bibeln von heute",
      "en": "Case 27a · Today's Bibles",
      "es": "Vitrina 27a · Las Biblias de hoy",
      "fr": "Vitrine 27a · Les Bibles d'aujourd'hui",
      "it": "Vetrina 27a · Le Bibbie di oggi"
    }
  },
  {
    f: "vitrina51.html",
    t: {
      "de": "Vitrine 28 · Die Sprachen der Welt",
      "en": "Case 28 · The languages of the world",
      "es": "Vitrina 28 · Las lenguas del mundo",
      "fr": "Vitrine 28 · Les langues du monde",
      "it": "Vetrina 28 · Le lingue del mondo"
    }
  },
  {
    f: "vitrina52.html",
    t: {
      "de": "Vitrine 29 · Die APA-Fassung",
      "en": "Case 29 · The APA version",
      "es": "Vitrina 29 · La versión APA",
      "fr": "Vitrine 29 · La version APA",
      "it": "Vetrina 29 · La versione APA"
    }
  },
  {
    f: "vitrina53.html",
    t: {
      "de": "Vitrine 30 · Die leere Vitrine",
      "en": "Case 30 · The empty case",
      "es": "Vitrina 30 · La vitrina vacía",
      "fr": "Vitrine 30 · La vitrine vide",
      "it": "Vetrina 30 · La vetrina vuota"
    }
  }
  ];
  // Rutas alternativas del Leporello (72 caras)
  var LEPORELLO_RUTAS = [
    { f: "index.html", t: { es: "Inicio · Leporello", en: "Home · Leporello" } },
    { f: "mhb-lep-01.html", t: { es: "1 · La biblioteca que se salvó porque se quemó", en: "1 · The library that was saved because it burned" } },
    { f: "mhb-lep-02.html", t: { es: "2 · La pieza que este museo no puede tener", en: "2 · The piece this museum cannot have" } },
    { f: "mhb-lep-03.html", t: { es: "3 · Por qué casi todo lo más antiguo salió de Egipto", en: "3 · Why almost everything oldest came out of Egypt" } },
    { f: "mhb-lep-04.html", t: { es: "4 · Mil años de un salto, y una palabra que no llegó", en: "4 · A thousand years in one leap, and a word that did not arrive" } },
    { f: "mhb-lep-05.html", t: { es: "5 · Consagrado para que no se vendiera nunca", en: "5 · Consecrated so it would never be sold" } },
    { f: "mhb-lep-06.html", t: { es: "6 · El incendio que no lo quemó", en: "6 · The fire that did not burn it" } },
    { f: "mhb-lep-07.html", t: { es: "7 · Un códice con dos maestros a la vez", en: "7 · A codex with two masters at once" } },
    { f: "mhb-lep-08.html", t: { es: "8 · El que firmó con la fecha, y el que no le falta nada", en: "8 · The one that signed with the date, and the one that lacks nothing" } },
    { f: "mhb-lep-09.html", t: { es: "9 · El asterisco (*) y el óbelo (÷), o cómo se inventó citar la fuente", en: "9 · The asterisk (*) and the obelus (÷), or how citing the source was invented" } },
    { f: "mhb-lep-10.html", t: { es: "10 · Por qué una hoja escrita por los dos lados cambia la historia", en: "10 · Why a leaf written on both sides changes history" } },
    { f: "mhb-lep-11.html", t: { es: "11 · Lo que es la Septuaginta, y lo que a este códice le falta", en: "11 · What the Septuagint is, and what this codex is missing" } },
    { f: "mhb-lep-12.html", t: { es: "12 · Las veintitrés mil correcciones, y los dos libros del final", en: "12 · The twenty-three thousand corrections, and the two books at the end" } },
    { f: "mhb-lep-13.html", t: { es: "13 · El regalo que llegó tarde, para un rey que ya se había muerto", en: "13 · The gift that came late, for a king who had already died" } },
    { f: "mhb-lep-14.html", t: { es: "14 · De dónde salió cada uno", en: "14 · Where each one came from" } },
    { f: "mhb-lep-15.html", t: { es: "15 · Las líneas que no están en ningún otro manuscrito del mundo", en: "15 · The lines that are in no other manuscript in the world" } },
    { f: "mhb-lep-16.html", t: { es: "16 · Lo que cabía en ciento veintitrés hojas", en: "16 · What fit in one hundred twenty-three leaves" } },
    { f: "mhb-lep-17.html", t: { es: "17 · Los cinco libros que le faltaban, y quién se los puso", en: "17 · The five books it lacked, and who added them" } },
    { f: "mhb-lep-18.html", t: { es: "18 · El orden de los cuatro, y la hoja que tardó siglos en aparecer", en: "18 · The order of the four, and the leaf that took centuries to turn up" } },
    { f: "mhb-lep-19.html", t: { es: "19 · Lo que cuesta una Biblia entera cuando se hace a mano", en: "19 · What a whole Bible costs when it is made by hand" } },
    { f: "mhb-lep-20.html", t: { es: "20 · El libro más hermoso del mundo, y uno de los peor copiados", en: "20 · The most beautiful book in the world, and one of the worst copied" } },
    { f: "mhb-lep-21.html", t: { es: "21 · El texto es de uno, las imágenes son de los que copiaron", en: "21 · The text is one man's; the images belong to those who copied it" } },
    { f: "mhb-lep-22.html", t: { es: "22 · La única que queda, y para quién se hizo", en: "22 · The only one left, and for whom it was made" } },
    { f: "mhb-lep-23.html", t: { es: "23 · Lo que firmó Facundo, y lo que no sabemos que firmara", en: "23 · What Facundus signed, and what we do not know that he signed" } },
    { f: "mhb-lep-24.html", t: { es: "24 · Casi cinco mil escenas, y el final en otro continente", en: "24 · Nearly five thousand scenes, and the ending on another continent" } },
    { f: "mhb-lep-25.html", t: { es: "25 · Siete dibujos ingleses pintados por una mano catalana", en: "25 · Seven English drawings painted by a Catalan hand" } },
    { f: "mhb-lep-26.html", t: { es: "26 · Cien años de Biblia en francés, y un rey que no alcanzó a verla", en: "26 · A hundred years of the Bible in French, and a king who did not live to see it" } },
    { f: "mhb-lep-27.html", t: { es: "27 · Por qué quedan tantos, y las tres piezas de esta vitrina", en: "27 · Why so many are left, and the three pieces in this display case" } },
    { f: "mhb-lep-28.html", t: { es: "28 · Lo que costó, renglón por renglón", en: "28 · What it cost, line by line" } },
    { f: "mhb-lep-29.html", t: { es: "29 · Tres costados abiertos en una sola página", en: "29 · Three opened sides on a single page" } },
    { f: "mhb-lep-30.html", t: { es: "30 · El libro impreso que se disfrazó de libro escrito", en: "30 · The printed book that disguised itself as a written one" } },
    { f: "mhb-lep-31.html", t: { es: "31 · El segundo libro, y el que casi nadie guardó", en: "31 · The second book, and the one almost no one kept" } },
    { f: "mhb-lep-32.html", t: { es: "32 · La columna de en medio, y la carrera que se perdió esperando", en: "32 · The middle column, and the race that was lost by waiting" } },
    { f: "mhb-lep-33.html", t: { es: "33 · Las palabras que Erasmo tuvo que inventar", en: "33 · The words Erasmus had to invent" } },
    { f: "mhb-lep-34.html", t: { es: "34 · Susana en el baño, o cómo se rastrea la Biblia de un grabador", en: "34 · Susanna at her bath, or how to trace an engraver's Bible" } },
    { f: "mhb-lep-35.html", t: { es: "35 · La edición que todavía se está haciendo", en: "35 · The edition that is still being made" } },
    { f: "mhb-lep-36.html", t: { es: "36 · Lo que acaba de un lado y lo que empieza del otro", en: "36 · What ends on one side and what begins on the other" } },
    { f: "mhb-lep-37.html", t: { es: "37 · Los dos que se quedaron en el campamento", en: "37 · The two who stayed in the camp" } },
    { f: "mhb-lep-38.html", t: { es: "38 · Quién llegó primero al castellano", en: "38 · Who reached Castilian first" } },
    { f: "mhb-lep-39.html", t: { es: "39 · Un rabino traduciendo para una orden militar cristiana", en: "39 · A rabbi translating for a Christian military order" } },
    { f: "mhb-lep-40.html", t: { es: "40 · Oír los evangelios cuando no se podían leer", en: "40 · Hearing the Gospels when they could not be read" } },
    { f: "mhb-lep-41.html", t: { es: "41 · La misma primera página, treinta años después y en otra lengua", en: "41 · The same first page, thirty years later and in another language" } },
    { f: "mhb-lep-42.html", t: { es: "42 · Lo que los alemanes ya tenían cuando llegó Lutero", en: "42 · What the Germans already had when Luther came along" } },
    { f: "mhb-lep-43.html", t: { es: "43 · Entregarle el libro al emperador en propia mano", en: "43 · Handing the book to the emperor in person" } },
    { f: "mhb-lep-44.html", t: { es: "44 · Dos portadas, y cuatro nombres para dos hombres", en: "44 · Two title pages, and four names for two men" } },
    { f: "mhb-lep-45.html", t: { es: "45 · Cómo se contrabandeaba un Nuevo Testamento", en: "45 · How a New Testament was smuggled" } },
    { f: "mhb-lep-46.html", t: { es: "46 · Por qué hay un oso donde debía haber una cruz", en: "46 · Why there is a bear where there should have been a cross" } },
    { f: "mhb-lep-47.html", t: { es: "47 · Lo que Valera corrigió, y lo que movió de sitio", en: "47 · What Valera corrected, and what he moved" } },
    { f: "mhb-lep-48.html", t: { es: "48 · Doscientos treinta años sin poder leerla en su lengua", en: "48 · Two hundred thirty years without being able to read it in their own language" } },
    { f: "mhb-lep-49.html", t: { es: "49 · El nombre que no venía en la portada", en: "49 · The name that was not on the title page" } },
    { f: "mhb-lep-50.html", t: { es: "50 · Contar la Biblia en episodios, y rescatar el libro que lo cuenta", en: "50 · Telling the Bible in episodes, and rescuing the book that tells it" } },
    { f: "mhb-lep-51.html", t: { es: "51 · Dos en tres años, después de cuatro siglos de latín", en: "51 · Two in three years, after four centuries of Latin" } },
    { f: "mhb-lep-52.html", t: { es: "52 · La primera que se tradujo de este lado del mar", en: "52 · The first translated on this side of the sea" } },
    { f: "mhb-lep-53.html", t: { es: "53 · Sesenta y cuatro años entre una mitad y la otra", en: "53 · Sixty-four years between one half and the other" } },
    { f: "mhb-lep-54.html", t: { es: "54 · Las notas al pie para el lector que no tiene a quién preguntar", en: "54 · Footnotes for the reader who has no one to ask" } },
    { f: "mhb-lep-55.html", t: { es: "55 · Ocho completas, y unas ciento cincuenta a medio camino", en: "55 · Eight complete, and some one hundred fifty halfway there" } },
    { f: "mhb-lep-56.html", t: { es: "56 · Por qué no basta traducir una vez a cada lengua", en: "56 · Why translating once into each language is not enough" } },
    { f: "mhb-lep-57.html", t: { es: "57 · Lo que cambia cuando el lector puede comprobar", en: "57 · What changes when the reader can check" } },
    { f: "mhb-lep-58.html", t: { es: "58 · Traducir el sonido, no sólo el sentido", en: "58 · Translating the sound, not only the sense" } },
    { f: "mhb-lep-59.html", t: { es: "59 · Cuatro siglos y medio de correcciones sobre el mismo trabajo", en: "59 · Four and a half centuries of corrections to the same work" } },
    { f: "mhb-lep-60.html", t: { es: "60 · Qué mirar cuando se comparan tres versiones", en: "60 · What to look for when comparing three versions" } },
    { f: "mhb-lep-61.html", t: { es: "61 · Cuatro grados de la misma decisión", en: "61 · Four degrees of the same decision" } },
    { f: "mhb-lep-62.html", t: { es: "62 · Lo que hay detrás de un título de propaganda", en: "62 · What lies behind an advertising title" } },
    { f: "mhb-lep-63.html", t: { es: "63 · Un encargo con segunda intención", en: "63 · A commission with an ulterior motive" } },
    { f: "mhb-lep-64.html", t: { es: "64 · El libro por el que casi todos empezaron", en: "64 · The book with which almost everyone began" } },
    { f: "mhb-lep-65.html", t: { es: "65 · Hechas para caber donde no caben los libros", en: "65 · Made to fit where books do not fit" } },
    { f: "mhb-lep-66.html", t: { es: "66 · La idea de Orígenes, en una edición de bolsillo", en: "66 · Origen's idea, in a pocket edition" } },
    { f: "mhb-lep-67.html", t: { es: "67 · Cuarenta kilos de Biblia, y por qué pesa tanto", en: "67 · Forty kilos of Bible, and why it weighs so much" } },
    { f: "mhb-lep-68.html", t: { es: "68 · El primer soporte que no es un objeto", en: "68 · The first medium that is not an object" } },
    { f: "mhb-lep-69.html", t: { es: "69 · Los ochenta y un libros, uno por uno", en: "69 · The eighty-one books, one by one" } },
    { f: "mhb-lep-70.html", t: { es: "70 · La palabra que faltaba, y qué quieren decir esas tres palabras", en: "70 · The missing word, and what those three words mean" } },
    { f: "mhb-lep-71.html", t: { es: "71 · Por qué hay una vitrina iluminada y sin nada dentro", en: "71 · Why there is a display case lit up with nothing inside" } },
    { f: "mhb-lep-72.html", t: { es: "72 · Lo que Moisés contestó cuando quisieron callarlos", en: "72 · What Moses answered when they wanted to silence them" } }
  ];

  var UI = {
    es: { indice: 'Inicio', ant: 'Anterior', sig: 'Siguiente', ir: 'Ir a', de: 'de', planos: 'Planos', planosLabel: 'Ver planos del museo' },
    en: { indice: 'Home', ant: 'Previous', sig: 'Next', ir: 'Go to', de: 'of', planos: 'Map', planosLabel: 'View museum floor plan' },
    fr: { indice: 'Accueil', ant: 'Précédent', sig: 'Suivant', ir: 'Aller à', de: 'sur', planos: 'Plans', planosLabel: 'Voir les plans du musée' },
    de: { indice: 'Start', ant: 'Zurück', sig: 'Weiter', ir: 'Gehe zu', de: 'von', planos: 'Pläne', planosLabel: 'Museumpläne anzeigen' },
    it: { indice: 'Inizio', ant: 'Precedente', sig: 'Successivo', ir: 'Vai a', de: 'di', planos: 'Piante', planosLabel: 'Vedere le piante del museo' }
  };

  // Intentar detectar idioma activo desde el script de la página (si existe)
  var idiomaActual = 'es';
  try {
    if (typeof mhbIdioma === 'function') idiomaActual = mhbIdioma() || 'es';
  } catch (e) {}
  if (!UI[idiomaActual]) idiomaActual = 'es';

  // Detectar si estamos en la sección Leporello (con o sin barra final)
  var enLeporello = /\/leporello(\/|$)/.test(location.pathname);
  var RUTAS_ACTIVAS = enLeporello ? LEPORELLO_RUTAS : RUTAS;
  var PREFIJO = enLeporello ? '/leporello/' : '';

  // Inyectar Tailwind CDN si no está presente (sin preflight para no romper estilos existentes)
  function injectTailwind() {
    if (document.getElementById('mhb-tailwind')) return;
    var script = document.createElement('script');
    script.id = 'mhb-tailwind';
    script.src = 'https://cdn.tailwindcss.com';
    script.defer = true;
    document.head.appendChild(script);

    var config = document.createElement('script');
    config.textContent = 'tailwind.config = { corePlugins: { preflight: false } };';
    document.head.appendChild(config);
  }
  injectTailwind();

  function archivoActual() {
    var p = location.pathname;
    // Leporello index sin barra final
    if (enLeporello && /^\/leporello\/?$/.test(p)) return 'index.html';
    var name = p.substring(p.lastIndexOf('/') + 1) || 'index.html';
    if (!name || name === '/') name = 'index.html';
    return name;
  }

  function posicion() {
    var name = archivoActual();
    for (var i = 0; i < RUTAS_ACTIVAS.length; i++) {
      if (RUTAS_ACTIVAS[i].f === name) return i;
    }
    return 0;
  }

  function href(name) {
    // En leporello usamos rutas absolutas para evitar problemas con trailingSlash: false
    if (enLeporello) {
      if (name === 'index.html') return '/leporello/';
      return '/leporello/' + name;
    }
    return name;
  }

  function svgIcon(path, size) {
    size = size || 18;
    return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>';
  }

  function render() {
    var nav = $('mhb-nav');
    var barra = $('mhb-barra');
    if (!nav) return;

    var idx = posicion();
    var u = UI[idiomaActual] || UI.es;
    var total = RUTAS_ACTIVAS.length - 1; // sin contar index.html
    var enInicio = idx === 0;

    var btnBase = 'inline-flex items-center justify-center h-10 w-10 rounded-lg border border-stone-700 bg-stone-800 text-amber-100 transition hover:bg-stone-700 hover:border-stone-600 focus:outline-none focus:ring-2 focus:ring-amber-500';
    var btnDisabled = 'inline-flex items-center justify-center h-10 w-10 rounded-lg border border-stone-800 bg-stone-900 text-stone-500 opacity-50 cursor-not-allowed';
    var selectClass = 'flex-1 min-w-0 h-10 px-3 rounded-lg border border-stone-700 bg-stone-800 text-amber-100 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer';

    var html = '';
    html += '<div class="flex items-center gap-2 px-3 py-2 bg-stone-900 border-b border-stone-800 sticky top-0 z-50 shadow-sm">';

    // Inicio
    html += '<a class="' + btnBase + '" href="' + href(RUTAS_ACTIVAS[0].f) + '" aria-label="' + esc(u.indice) + '">' +
            svgIcon('<path d="M12 3l9 8h-3v8h-5v-5h-2v5H6v-8H3z"/>') + '</a>';

    // Planos del museo (global)
    html += '<a class="' + btnBase + '" href="/planos.html" aria-label="' + esc(u.planosLabel) + '" title="' + esc(u.planosLabel) + '">' +
            svgIcon('<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z"/><path d="M9 3v15M15 6v15"/>') + '</a>';

    // Anterior
    if (idx > 0) {
      html += '<a class="' + btnBase + '" href="' + href(RUTAS_ACTIVAS[idx - 1].f) + '" aria-label="' + esc(u.ant) + '">' +
              svgIcon('<path d="M15 18l-6-6 6-6"/>') + '</a>';
    } else {
      html += '<span class="' + btnDisabled + '" aria-disabled="true" aria-label="' + esc(u.ant) + '">' +
              svgIcon('<path d="M15 18l-6-6 6-6"/>') + '</span>';
    }

    // Selector
    html += '<select class="' + selectClass + '" id="mhb-sel" aria-label="' + esc(u.ir) + '">';
    for (var i = 0; i < RUTAS_ACTIVAS.length; i++) {
      var label = RUTAS_ACTIVAS[i].t[idiomaActual] || RUTAS_ACTIVAS[i].t.es;
      html += '<option value="' + i + '"' + (i === idx ? ' selected' : '') + ' class="bg-stone-800 text-amber-100">' + esc(label) + '</option>';
    }
    html += '</select>';

    // Siguiente
    if (idx < RUTAS_ACTIVAS.length - 1) {
      html += '<a class="' + btnBase + '" href="' + href(RUTAS_ACTIVAS[idx + 1].f) + '" aria-label="' + esc(u.sig) + '">' +
              svgIcon('<path d="M9 18l6-6-6-6"/>') + '</a>';
    } else {
      html += '<span class="' + btnDisabled + '" aria-disabled="true" aria-label="' + esc(u.sig) + '">' +
              svgIcon('<path d="M9 18l6-6-6-6"/>') + '</span>';
    }

    // Contador
    var displayPos = enInicio ? '—' : (idx + '/' + total);
    html += '<span class="text-xs font-medium text-stone-400 tabular-nums w-10 text-center">' + displayPos + '</span>';

    html += '</div>';

    nav.innerHTML = html;

    if (barra) {
      var pct = enInicio ? 0 : Math.round((idx / total) * 100);
      barra.className = 'h-1 bg-amber-500 transition-all duration-200 ease-out';
      barra.style.width = pct + '%';
    }

    // Escuchar cambios en el selector
    var sel = $('mhb-sel');
    if (sel) {
      sel.onchange = function () {
        var target = parseInt(sel.value, 10);
        if (target === idx) return;
        location.href = href(RUTAS_ACTIVAS[target].f);
      };
    }
  }

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Renderizar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
