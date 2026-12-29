// Wonderland — inhoud van de negen lessen (verhaal, hoofdpad, omwegen, exit-vragen, ★).
// Gegenereerd uit de oude data.js, avontuur-data.js en avontuur-feedback.js; antwoorden van de opdrachten staan hier leesbaar, die van de exit-vragen als hash.
// Platen: John Tenniel (1865), publiek domein, lokaal in wonderland/platen/.
window.WL_INHOUD = {
 "lessen": [
  {
   "nr": 1,
   "titel": "De gang met deuren",
   "plek": "De gang met deuren",
   "leerdoelOud": "Alkanen, alkenen en alkynen herkennen; stamnamen; structuurformules met en zonder H",
   "plaat": "wonderland/platen/alice03a.gif",
   "scenePlaat": "wonderland/platen/alice03a.gif",
   "intro": [
    "Plof! Alice ligt op een hoop droge bladeren, in een lange, lage gang. Overal deuren — allemaal op slot.",
    "Het Witte Konijn rent voorbij. “O mijn oren en snorharen, wat ben ik laat!” Uit zijn vestzak dwarrelt een briefje…"
   ],
   "scene": [
    "Alice volgt het Witte Konijn een donker hol in… en valt… en valt… en valt.",
    "Tot ze — plof! — op een hoop droge bladeren belandt, in een lange, lage hal. Overal deuren. Allemaal op slot.",
    "Op een glazen tafeltje staan flesjes. Op de etiketten staan geen woorden, maar vreemde tekentjes: lijnen, en de letter C.",
    "Achter het kleinste deurtje ziet Alice de mooiste tuin die ze ooit zag. Maar het slot heeft vier draaischijven. En de code… die zit in de flesjes."
   ],
   "duur": "Ongeveer 20 minuten. Wat je in de les niet af krijgt, maak je thuis af.",
   "boekje": "Structuurformules tekenen oefen je in het boekje: les 1, opgave 3 en 10.",
   "einde": "Alice is door het deurtje. Maar het avontuur is nog niet voorbij: in de tuin wacht een schatkist.",
   "personages": {
    "A": {
     "naam": "Het Witte Konijn",
     "plaat": "wonderland/platen/alice02a.gif"
    },
    "B": {
     "naam": "De Kolderkat",
     "plaat": "wonderland/platen/alice23a.gif"
    },
    "C": {
     "naam": "De Hoedenmaker",
     "plaat": "wonderland/platen/alice25a.gif"
    },
    "K": {
     "naam": "De Rups",
     "plaat": "wonderland/platen/alice15a.gif"
    }
   },
   "hoofdpad": [
    {
     "id": "h1",
     "type": "naam",
     "verhaal": "Op het briefje staat alleen dit. “Dat is het wachtwoord,” fluistert een stemmetje uit het sleutelgat.",
     "formule": "C₄H₁₀",
     "vraag": "Geef de naam van deze stof.",
     "hint": "Tel de C-atomen. Welke stam hoort daarbij? En welke uitgang hoort bij een stof met alleen enkele bindingen?",
     "omweg": "A",
     "goed": "Het stemmetje giechelt. “Goed zo. Maar daarmee ben je er nog lang niet.”",
     "parallel": {
      "verhaal": "Terug in de gang. Onder de deurmat ligt nóg een briefje.",
      "formule": "C₈H₁₈",
      "vraag": "Geef de naam van deze stof.",
      "hint": "Tel de C-atomen en zoek de stam op in het rijtje van het Konijn.",
      "type": "naam",
      "antw": [
       "octaan"
      ],
      "fouten": {
       "heptaan": "De uitgang klopt. Tel de C-atomen nog eens.",
       "nonaan": "De uitgang klopt. Tel de C-atomen nog eens.",
       "octeen": "De stam klopt. Past de uitgang bij het aantal H-atomen?"
      },
      "zo": "8 C-atomen → stam <b>oct-</b>. 18 H-atomen = 2 × 8 + 2, dus alleen enkele bindingen: <b>octaan</b>.",
      "id": "p1"
     },
     "antw": [
      "butaan"
     ],
     "fouten": {
      "propaan": "De uitgang klopt. Tel de C-atomen nog eens.",
      "pentaan": "De uitgang klopt. Tel de C-atomen nog eens.",
      "buteen": "De stam klopt. Past de uitgang bij het aantal H-atomen?",
      "butyn": "De stam klopt. Past de uitgang bij het aantal H-atomen?",
      "but-1-een": "De stam klopt. Past de uitgang bij het aantal H-atomen?"
     },
     "zo": "4 C-atomen → stam <b>but-</b>. 10 H-atomen = 2 × 4 + 2, dus alleen enkele bindingen → <b>-aan</b>: <b>butaan</b>."
    },
    {
     "id": "h3",
     "type": "kies",
     "verhaal": "Op een glazen tafeltje liggen zes gouden sleuteltjes. Op het label van de volgende deur staat: hexaan.",
     "vraag": "Kies álle sleuteltjes die passen: de structuurformules van hexaan.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C",
          null
         ],
         [
          3,
          2,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": true
      },
      {
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          4,
          1,
          "C",
          null
         ],
         [
          4,
          2,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ]
        ]
       },
       "label": "B",
       "omweg": "K",
       "goed": false
      },
      {
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ]
        ]
       },
       "label": "C",
       "omweg": "C",
       "goed": false
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ]
        ]
       },
       "omweg": "A",
       "goed": true
      },
      {
       "volledig": {
        "atomen": [
         [
          0,
          1,
          "C",
          null
         ],
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ]
        ]
       },
       "label": "F",
       "omweg": "K",
       "goed": true
      }
     ],
     "hint": "Volg bij elk sleuteltje de keten van uiteinde tot uiteinde: zes C-atomen achter elkaar, zonder zijtak, en alleen enkele bindingen?",
     "goed": "Drie sleuteltjes passen — en alle drie draaien ze soepel om.",
     "parallel": {
      "verhaal": "Achter de deur ligt weer een sleutelbos. Op dit label staat: butaan.",
      "vraag": "Kies álle sleuteltjes die passen: de structuurformules van butaan.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C",
           null
          ],
          [
           1,
           2,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ]
         ]
        },
        "label": "C",
        "goed": false
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           1,
           3,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C",
           null
          ],
          [
           2,
           2,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ]
         ]
        },
        "label": "E",
        "goed": false
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ]
         ]
        },
        "goed": true
       }
      ],
      "hint": "Volg bij elk sleuteltje de keten van uiteinde tot uiteinde. Zitten er 4 C-atomen achter elkaar, zonder zijtak, en alleen enkele bindingen?",
      "type": "kies",
      "optieUitleg": {
       "A": "Deze keten heeft 3 C-atomen.",
       "C": "Vier C-atomen, maar met een dubbele binding: dit is geen alkaan.",
       "D": "Hier zit één C-atoom aan drie andere C-atomen vast: een vertakking.",
       "E": "Deze keten heeft 5 C-atomen."
      },
      "zo": "Twee sleuteltjes passen: <b>B</b> (met een knik) en <b>F</b> (recht). Allebei 4 C-atomen achter elkaar, zonder zijtak en met alleen enkele bindingen.",
      "id": "p3"
     },
     "optieUitleg": {
      "B": "Deze keten heeft 7 C-atomen.",
      "C": "Zes C-atomen, maar met een dubbele binding: dit is geen alkaan.",
      "D": "Hier zit één C-atoom aan drie andere C-atomen vast: een vertakking."
     },
     "zo": "Drie sleuteltjes passen: <b>A</b> (met een knik), <b>E</b> (recht) en <b>F</b> (als een U). Volg je de keten van uiteinde tot uiteinde, dan tel je telkens 6 C-atomen achter elkaar, zonder zijtak en met alleen enkele bindingen."
    },
    {
     "id": "h4",
     "type": "indeling",
     "verhaal": "Op het tafeltje staan vijf flesjes. “Pas op,” waarschuwt het stemmetje. “Ze lijken op elkaar, maar ze zijn het niet.”",
     "vraag": "Wat voor soort stof zit er in elk flesje? Elk flesje bevat een stof zonder ring en met hoogstens één dubbele of drievoudige binding.",
     "items": [
      "C₅H₁₀",
      "C₇H₁₂",
      "C₆H₁₄",
      "C₃H₆",
      "C₅H₈"
     ],
     "keuzes": [
      "alkaan",
      "alkeen",
      "alkyn"
     ],
     "hint": "Reken bij elk flesje uit hoeveel H-atomen een alkaan met dat aantal C-atomen zou hebben, en vergelijk.",
     "omweg": "C",
     "goed": "Alice zet de flesjes netjes op een rij.",
     "parallel": {
      "verhaal": "In een la vindt Alice nog vijf flesjes.",
      "vraag": "Wat voor soort stof zit er in elk flesje? Elk flesje bevat een stof zonder ring en met hoogstens één dubbele of drievoudige binding.",
      "items": [
       "C₄H₁₀",
       "C₄H₆",
       "C₈H₁₆",
       "C₆H₁₀",
       "C₁₀H₂₀"
      ],
      "keuzes": [
       "alkaan",
       "alkeen",
       "alkyn"
      ],
      "hint": "Hoeveel H heeft een alkaan met hetzelfde aantal C-atomen? Hoeveel H minder heeft een alkeen, en een alkyn?",
      "type": "indeling",
      "rijen": [
       "alkaan",
       "alkyn",
       "alkeen",
       "alkyn",
       "alkeen"
      ],
      "rijHints": [
       "Een alkaan met 4 C-atomen heeft 10 H-atomen. Hoeveel heeft deze stof er?",
       "Een alkaan met 4 C-atomen heeft 10 H-atomen. Hoeveel heeft deze stof er?",
       "Een alkaan met 8 C-atomen heeft 18 H-atomen. Hoeveel heeft deze stof er?",
       "Een alkaan met 6 C-atomen heeft 14 H-atomen. Hoeveel heeft deze stof er?",
       "Een alkaan met 10 C-atomen heeft 22 H-atomen. Hoeveel heeft deze stof er?"
      ],
      "zo": "C₄H₁₀ alkaan · C₄H₆ alkyn (4 H minder) · C₈H₁₆ alkeen (2 H minder) · C₆H₁₀ alkyn · C₁₀H₂₀ alkeen.",
      "id": "p4"
     },
     "rijen": [
      "alkeen",
      "alkyn",
      "alkaan",
      "alkeen",
      "alkyn"
     ],
     "rijHints": [
      "Een alkaan met 5 C-atomen heeft 12 H-atomen. Hoeveel heeft deze stof er?",
      "Een alkaan met 7 C-atomen heeft 16 H-atomen. Hoeveel heeft deze stof er?",
      "Een alkaan met 6 C-atomen heeft 14 H-atomen. Hoeveel heeft deze stof er?",
      "Een alkaan met 3 C-atomen heeft 8 H-atomen. Hoeveel heeft deze stof er?",
      "Een alkaan met 5 C-atomen heeft 12 H-atomen. Hoeveel heeft deze stof er?"
     ],
     "zo": "Reken per flesje uit hoeveel H-atomen het alkaan zou hebben (2n + 2). Evenveel → alkaan, 2 minder → alkeen, 4 minder → alkyn.<br>C₅H₁₀ alkeen · C₇H₁₂ alkyn · C₆H₁₄ alkaan · C₃H₆ alkeen · C₅H₈ alkyn."
    },
    {
     "id": "h6",
     "type": "getal",
     "verhaal": "Achter een gordijn zit een piepklein deurtje. Op het slot is een molecuul getekend — maar zónder H-atomen.",
     "keten": {
      "atomen": [
       "C",
       "C",
       "C",
       "C",
       "C",
       "C"
      ],
      "bindingen": [
       1,
       1,
       1,
       1,
       1
      ]
     },
     "vraag": "Hoeveel H-atomen heeft dit molecuul?",
     "hint": "Een C-atoom heeft altijd 4 bindingen. Hoeveel daarvan gaan bij elk C-atoom al naar andere C-atomen?",
     "omweg": "B",
     "goed": "Het slotje springt open. Achter het deurtje ligt de mooiste tuin die Alice ooit zag.",
     "parallel": {
      "verhaal": "Naast het deurtje hangt nog een slotje, ook zonder H-atomen getekend.",
      "keten": {
       "atomen": [
        "C",
        "C",
        "C",
        "C"
       ],
       "bindingen": [
        1,
        1,
        1
       ]
      },
      "vraag": "Hoeveel H-atomen heeft dit molecuul?",
      "hint": "Tel per C-atoom: hoeveel bindingen naar C, en hoeveel H zijn er dan nog nodig om op 4 te komen?",
      "type": "getal",
      "antw": [
       "10"
      ],
      "fouten": {
       "8": "Tel de H-atomen aan de uiteinden nog eens na.",
       "12": "Niet elk C-atoom heeft evenveel H-atomen.",
       "16": "Een deel van de vier bindingen gaat naar andere C-atomen."
      },
      "zo": "Uiteinden: 2 × 3 H. Midden: 2 × 2 H. Samen <b>10</b> H-atomen (C₄H₁₀).",
      "id": "p6"
     },
     "antw": [
      "14"
     ],
     "fouten": {
      "6": "Een C-atoom heeft 4 bindingen. Hoeveel daarvan gaan naar H?",
      "12": "Tel de H-atomen aan de uiteinden nog eens na.",
      "18": "Niet elk C-atoom heeft evenveel H-atomen.",
      "24": "Een deel van de vier bindingen gaat naar andere C-atomen."
     },
     "zo": "Uiteinden: 2 × 3 H. Midden: 4 × 2 H. Samen <b>14</b> H-atomen (C₆H₁₄)."
    },
    {
     "id": "h7",
     "type": "vergelijking",
     "verhaal": "Aan de muur hangt een lamp die brandt op pentaan. Op het glas staat de reactie, maar de getallen zijn weggevaagd.",
     "vraag": "Maak de vergelijking van de volledige verbranding van pentaan kloppend.",
     "links": [
      {
       "f": "C₅H₁₂",
       "a": {
        "C": 5,
        "H": 12
       }
      },
      {
       "f": "O₂",
       "a": {
        "O": 2
       }
      }
     ],
     "rechts": [
      {
       "f": "CO₂",
       "a": {
        "C": 1,
        "O": 2
       }
      },
      {
       "f": "H₂O",
       "a": {
        "H": 2,
        "O": 1
       }
      }
     ],
     "hint": "Begin bij C, dan H, en als laatste O.",
     "omweg": "V",
     "goed": "De lamp springt aan en verlicht de hele gang.",
     "parallel": {
      "verhaal": "Verderop hangt nog een lamp. Deze brandt op heptaan.",
      "vraag": "Maak de vergelijking van de volledige verbranding van heptaan kloppend.",
      "links": [
       {
        "f": "C₇H₁₆",
        "a": {
         "C": 7,
         "H": 16
        }
       },
       {
        "f": "O₂",
        "a": {
         "O": 2
        }
       }
      ],
      "rechts": [
       {
        "f": "CO₂",
        "a": {
         "C": 1,
         "O": 2
        }
       },
       {
        "f": "H₂O",
        "a": {
         "H": 2,
         "O": 1
        }
       }
      ],
      "hint": "Begin bij C, dan H, en als laatste O.",
      "type": "vergelijking",
      "zo": "C: 7 → <b>7</b> CO₂. H: 16 → <b>8</b> H₂O. O rechts: 14 + 8 = 22 → <b>11</b> O₂.<br>C₇H₁₆ + 11 O₂ ⟶ 7 CO₂ + 8 H₂O",
      "id": "p7"
     },
     "zo": "C: 5 → <b>5</b> CO₂. H: 12 → <b>6</b> H₂O. O rechts: 10 + 6 = 16 → <b>8</b> O₂.<br>C₅H₁₂ + 8 O₂ ⟶ 5 CO₂ + 6 H₂O"
    },
    {
     "id": "h8",
     "type": "formule",
     "verhaal": "Onder de lamp ligt een briefje van het Konijn: “Eén molecuul van mijn lampolie gaf bij volledige verbranding 6 moleculen CO₂ en 6 moleculen H₂O.” De lampolie is een koolwaterstof.",
     "vraag": "Geef de molecuulformule van de lampolie.",
     "hint": "Elk C-atoom komt in één molecuul CO₂. Hoeveel H-atomen zitten er in één molecuul H₂O?",
     "omweg": "V",
     "goed": "Het Konijn knikt. “Precies mijn olie.”",
     "parallel": {
      "verhaal": "Op de achterkant staat nog iets: “De reserve-olie gaf per molecuul 7 moleculen CO₂ en 8 moleculen H₂O.” Ook de reserve-olie is een koolwaterstof.",
      "vraag": "Geef de molecuulformule van de reserve-olie.",
      "hint": "Elk C-atoom komt in één molecuul CO₂. Hoeveel H-atomen zitten er in één molecuul H₂O?",
      "type": "formule",
      "antw": [
       "C7H16"
      ],
      "fouten": {
       "C7H8": "Een molecuul H₂O bevat 2 H-atomen. Hoeveel H-atomen zitten er dan in 8 moleculen H₂O?"
      },
      "zo": "7 C-atomen en 16 H-atomen: <b>C₇H₁₆</b>, heptaan.",
      "id": "p8"
     },
     "antw": [
      "C6H12"
     ],
     "fouten": {
      "C6H6": "Een molecuul H₂O bevat 2 H-atomen. Hoeveel H-atomen zitten er dan in 6 moleculen H₂O?",
      "C6H12O18": "De O-atomen komen uit de zuurstof (O₂), niet uit de olie."
     },
     "zo": "6 moleculen CO₂ → 6 C-atomen. 6 moleculen H₂O → 12 H-atomen. De olie is <b>C₆H₁₂</b>."
    }
   ],
   "omwegen": {
    "A": {
     "personage": "A",
     "verhaal": "Het Witte Konijn kijkt op zijn horloge. “Geen tijd, geen tijd! Tel gewoon de C-atomen, dan weet je de naam!”",
     "voorbeeld": {
      "tekst": "Bij een alkaan bepaalt het aantal C-atomen de <b>stam</b> van de naam. Achter de stam komt <b>-aan</b>.",
      "stammen": true,
      "uitwerking": "Voorbeeld: C₃H₈ heeft <b>3</b> C-atomen → stam <b>prop-</b> → <b>propaan</b>."
     },
     "aanleiding": "Het ging mis bij de naam: de stam of de uitgang.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“Nu jij, snel!” zegt het Konijn, en tikt op zijn horloge.",
      "formule": "C₂H₆",
      "vraag": "Geef de naam van deze stof.",
      "hint": "Tel de C-atomen en zoek de stam op in het rijtje hierboven.",
      "id": "oA",
      "antw": [
       "ethaan"
      ],
      "fouten": {
       "methaan": "Tel de C-atomen nog eens.",
       "propaan": "Tel de C-atomen nog eens.",
       "etheen": "De stam klopt. Past de uitgang bij het aantal H-atomen?"
      },
      "zo": "2 C-atomen → <b>eth-</b>, alleen enkele bindingen → <b>ethaan</b>."
     }
    },
    "B": {
     "personage": "B",
     "verhaal": "Eerst verschijnt alleen een grijns. Dan de rest van de Kolderkat. “Elk koolstofatoom heeft vier armen,” spint hij. “Niet drie. Niet vijf. Tel maar.”",
     "voorbeeld": {
      "tekst": "Elk C-atoom heeft precies <b>4 bindingen</b>. Een H-atoom heeft er <b>1</b>.",
      "structuren": [
       {
        "label": "ethaan",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "In ethaan heeft elk C-atoom 1 binding naar het andere C-atoom en 3 naar H-atomen: samen <b>4</b>."
     },
     "aanleiding": "Het ging mis bij het aantal bindingen van een C-atoom.",
     "makkelijk": {
      "type": "kies",
      "enkel": true,
      "verhaal": "De Kat tekent met zijn staart een molecuul in het zand.",
      "volledig": {
       "atomen": [
        [
         0,
         0,
         "C",
         null
        ],
        [
         1,
         0,
         "C",
         1
        ],
        [
         2,
         0,
         "C",
         null
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ]
       ]
      },
      "vraag": "Klopt deze structuurformule?",
      "opties": [
       {
        "label": "Ja",
        "tekst": "Ja"
       },
       {
        "label": "Nee",
        "tekst": "Nee"
       }
      ],
      "hint": "Tel de bindingen van het middelste C-atoom.",
      "id": "oB",
      "antw": [
       "Nee"
      ],
      "zo": "Het middelste C-atoom heeft 2 bindingen naar C en maar 1 naar H: samen 3. Er hoort nog een H bij. Dus: <b>nee</b>."
     }
    },
    "C": {
     "personage": "C",
     "verhaal": "“Geen plaats! Geen plaats!” roept de Hoedenmaker. “Behalve voor waterstof: aan de uiteinden drie, in het midden twee!”",
     "voorbeeld": {
      "tekst": "In een alkaan heeft een C-atoom aan het <b>uiteinde 3 H</b> en een C-atoom in het <b>midden 2 H</b>. Daarom geldt voor elk alkaan <b>CₙH₂ₙ₊₂</b>. Een dubbele binding kost 2 H, een drievoudige binding 4 H.",
      "structuren": [
       {
        "label": "propaan · alkaan · C₃H₈",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ]
         ]
        }
       },
       {
        "label": "propeen · alkeen · C₃H₆",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ]
         ]
        }
       },
       {
        "label": "propyn · alkyn · C₃H₄",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           3
          ],
          [
           1,
           2,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Propaan: 3 + 2 + 3 = <b>8</b> H-atomen. Dat klopt met 2 × 3 + 2 = 8."
     },
     "aanleiding": "Het ging mis bij het aantal H-atomen.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Een kopje thee als je dit weet,” zegt de Hoedenmaker.",
      "formule": "pentaan",
      "vraag": "Hoeveel H-atomen heeft één molecuul pentaan?",
      "hint": "Pentaan heeft 5 C-atomen: twee aan de uiteinden en drie in het midden.",
      "id": "oC",
      "antw": [
       "12"
      ],
      "fouten": {
       "10": "Tel de H-atomen aan de uiteinden nog eens na.",
       "15": "Niet elk C-atoom heeft evenveel H-atomen.",
       "20": "Een deel van de vier bindingen gaat naar andere C-atomen."
      },
      "zo": "2 × 3 + 3 × 2 = <b>12</b> H-atomen."
     }
    },
    "K": {
     "personage": "K",
     "verhaal": "De Rups kronkelt over zijn paddenstoel. “Kijk,” zegt hij traag. “Ik buig… ik kronkel… maar ik ben nog steeds één rups.”",
     "voorbeeld": {
      "tekst": "Een keten mag in een tekening een <b>knik</b> hebben. Dat verandert niets aan de stof: volg de keten van uiteinde tot uiteinde en tel de C-atomen. Een <b>vertakking</b> is iets anders: daar zit één C-atoom aan <b>drie</b> andere C-atomen vast.",
      "structuren": [
       {
        "label": "pentaan",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ]
         ]
        }
       },
       {
        "label": "ook pentaan: alleen een knik",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C",
           null
          ],
          [
           2,
           2,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ]
         ]
        }
       },
       {
        "label": "vertakt: een andere stof",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           1,
           4,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "In de eerste twee tekeningen zit elk C-atoom aan hoogstens <b>twee</b> andere C-atomen vast: één keten van 5. In de derde zit het tweede C-atoom aan <b>drie</b> C-atomen vast."
     },
     "aanleiding": "Het ging mis bij de vorm van de keten: een knik of een vertakking?",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Tel mijn ringen,” zegt de Rups, en hij kronkelt nog wat verder.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         1,
         1
        ],
        [
         2,
         1
        ],
        [
         3,
         1
        ],
        [
         3,
         2
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ]
       ]
      },
      "vraag": "Hoeveel C-atomen telt de keten van dit molecuul?",
      "hint": "Begin bij een uiteinde en volg de bindingen, ook om de hoeken.",
      "id": "oK",
      "antw": [
       "6"
      ],
      "fouten": {
       "4": "Volg de keten ook om de hoeken.",
       "5": "Volg de keten ook om de hoeken."
      },
      "zo": "De keten loopt twee keer om de hoek, maar het blijft één keten van <b>6</b> C-atomen."
     }
    },
    "V": {
     "personage": "B",
     "verhaal": "De Kolderkat grijnst in het licht van de lamp. “Branden is tellen,” spint hij. “Wat erin gaat, komt er ook weer uit.”",
     "voorbeeld": {
      "tekst": "Bij een <b>volledige verbranding</b> komen alle C-atomen in CO₂ en alle H-atomen in H₂O. Maak de vergelijking kloppend in de volgorde <b>C → H → O</b>.",
      "uitwerking": "CH₄ + O₂ ⟶ CO₂ + H₂O. C: 1 → <b>1</b> CO₂. H: 4 → <b>2</b> H₂O. O rechts: 2 + 2 = 4 → <b>2</b> O₂. Dus: CH₄ + 2 O₂ ⟶ CO₂ + 2 H₂O."
     },
     "aanleiding": "Een reactievergelijking kloppend maken is lastig. De Kolderkat laat zien hoe je dat stap voor stap doet.",
     "makkelijk": {
      "id": "oV",
      "type": "vergelijking",
      "verhaal": "“Nu jij,” zegt de Kat. Hij wijst naar een fakkel op propyn.",
      "vraag": "Maak de vergelijking van de volledige verbranding van propyn kloppend.",
      "hint": "Begin bij C, dan H, en als laatste O.",
      "links": [
       {
        "f": "C₃H₄",
        "a": {
         "C": 3,
         "H": 4
        }
       },
       {
        "f": "O₂",
        "a": {
         "O": 2
        }
       }
      ],
      "rechts": [
       {
        "f": "CO₂",
        "a": {
         "C": 1,
         "O": 2
        }
       },
       {
        "f": "H₂O",
        "a": {
         "H": 2,
         "O": 1
        }
       }
      ],
      "zo": "C₃H₄ + 4 O₂ ⟶ 3 CO₂ + 2 H₂O"
     }
    }
   },
   "exit": [
    {
     "tekst": "Op flesje 1 staat dit molecuul, getekend zónder H-atomen:",
     "formule": "C–C≡C–C",
     "structuur": {
      "atomen": [
       "C",
       "C",
       "C",
       "C"
      ],
      "bindingen": [
       1,
       3,
       1
      ]
     },
     "vraag": "Hoeveel H-atomen heeft dit molecuul?",
     "hints": {
      "4": "De C-atomen aan de uiteinden hebben maar één binding naar een ander C-atoom.",
      "8": "Tel per C-atoom: hoeveel bindingen heeft hij al via de drievoudige binding?",
      "10": "Dit is geen alkaan. Wat doet die drievoudige binding met het aantal plekken voor H?"
     },
     "hint": "Een C-atoom heeft altijd 4 bindingen. Vul elk C-atoom aan met H tot het er 4 heeft.",
     "hz": "wl|1|0",
     "antwH": 1227582931
    },
    {
     "tekst": "Op flesje 2 staat alleen een naam:",
     "formule": "heptaan",
     "vraag": "Hoeveel H-atomen heeft één molecuul?",
     "hints": {
      "12": "Heptaan is een alkaan: alleen enkele bindingen. Welke algemene formule hoort daarbij?",
      "14": "Heptaan is een alkaan: alleen enkele bindingen. Welke algemene formule hoort daarbij?",
      "18": "Hoeveel C-atomen hoort bij 'hept-'?"
     },
     "hint": "Welk aantal C-atomen hoort bij 'hept-'? En is het een alkaan, alkeen of alkyn?",
     "hz": "wl|1|1",
     "antwH": 3745316377
    },
    {
     "tekst": "Teken de structuurformule van het onvertakte alkeen met 5 C-atomen, waarbij de dubbele binding aan het uiteinde van de keten zit.",
     "formule": "",
     "vraag": "Hoeveel H-atomen zitten er aan het tweede C-atoom?",
     "hints": {
      "0": "Tel nog eens: 4 bindingen in totaal. Hoeveel gaan er naar C-atomen?",
      "2": "Het tweede C-atoom doet ook mee aan de dubbele binding. Hoeveel bindingen heeft hij dan nog over?",
      "3": "Tel de bindingen van het tweede C-atoom: naar links, naar rechts — en is één daarvan dubbel?"
     },
     "hint": "Teken de keten en tel bij het tweede C-atoom hoeveel bindingen al naar C-atomen gaan.",
     "hz": "wl|1|2",
     "antwH": 4045714604
    },
    {
     "tekst": "Op het laatste flesje staat:",
     "formule": "een alkaan met 22 H-atomen",
     "vraag": "Hoeveel C-atomen heeft dit molecuul?",
     "hints": {
      "9": "Reken het na: hoeveel H heeft een alkaan met 9 C-atomen?",
      "11": "Bij een alkaan is het aantal H niet precies 2× het aantal C. Wat komt er nog bij?",
      "12": "Bij een alkaan hoort CₙH₂ₙ₊₂. Wat is n als 2n + 2 = 22?"
     },
     "hint": "Gebruik de algemene formule van een alkaan en reken terug.",
     "hz": "wl|1|3",
     "antwH": 298263189
    }
   ],
   "ster": [
    {
     "tekst": "Achter een gordijn vind je nog een flesje:",
     "formule": "C₆H₁₀ — onvertakt, géén ring en géén drievoudige binding",
     "vraag": "Toch bestaat dit molecuul. Teken een mogelijke structuur. Hoeveel dubbele bindingen heeft het?",
     "hint": "Vergelijk met een alkyn met 6 C-atomen: hoeveel H heeft dat? Op welke andere manier kun je evenveel H 'kwijtraken'?",
     "antw": "2",
     "intro": "Achter de stapel bladeren glinstert een gouden slotje. Het is maar voor heel weinig mensen te openen."
    },
    {
     "tekst": "In een geheime la ligt nog een flesje.",
     "formule": "een alkaan met een molecuulmassa van 72,15 u",
     "vraag": "Hoeveel C-atomen heeft dit molecuul?",
     "hint": "Reken de molecuulmassa uit van een paar alkanen (C = 12,01 u, H = 1,008 u). Welke komt uit op 72,15 u?",
     "antw": "5",
     "extra": true
    }
   ],
   "na": {
    "plaat": "wonderland/platen/alice06a.gif",
    "tekst": [
     "Klik. De vier schijven vallen op hun plek en het deurtje zwaait open. De geur van rozen waait de hal in.",
     "Maar Alice is véél te groot om erdoor te passen. Terwijl ze daar zit te huilen, rent het Witte Konijn voorbij:",
     "“Mary Ann! Wat doe jíj hier? Ren naar huis en haal mijn handschoenen!”",
     "Maar Alice heet helemaal geen Mary Ann…"
    ]
   },
   "geheimIntro": "Achter de stapel bladeren glinstert een gouden slotje. Het is maar voor heel weinig mensen te openen.",
   "kluisIntro": "In de tuin staat een oude schatkist met vijf draaischijven. Wie hem opent, krijgt een edelsteen. Werk in je schrift en teken waar dat helpt. Als je alle getallen hebt ingevuld, zie je per getal of het klopt."
  },
  {
   "nr": 2,
   "titel": "Het huis van het Witte Konijn",
   "plek": "Het huis van het Witte Konijn",
   "leerdoelOud": "Alkanen met vertakkingen systematisch benoemen; plaatsnummer van de dubbele of drievoudige binding (-een/-yn)",
   "plaat": "wonderland/platen/alice02a.gif",
   "scenePlaat": "wonderland/platen/alice02a.gif",
   "intro": [
    "Het Witte Konijn ziet Alice voor zijn dienstmeid aan. “Mary Ann! Haal mijn handschoentjes en mijn waaier, vlug!”",
    "Alice rent naar het huisje met het koperen bordje: W. RABBIT. Binnen staan overal potjes en flesjes — met etiketten in het haastige, slordige handschrift van het Konijn."
   ],
   "scene": [
    "Alice rent achter het Konijn aan, naar een klein huisje met een glanzend koperen bordje op de deur: W. RABBIT.",
    "Binnen staan planken vol potjes en flesjes, elk met een etiket in het haastige handschrift van het Konijn. Want het Konijn heeft altijd haast. En wie haast heeft, schrijft slordig.",
    "“Mary Ann!” had hij haar nageroepen. Alice weet nu: een verkeerde naam is gevaarlijk. Wie een verkeerde naam krijgt, wordt voor iemand anders aangezien.",
    "Op de deur naar boven hangt een slot met vier schijven. De code? Die zit in de verbeterde etiketten."
   ],
   "duur": "Ongeveer 20 minuten. Wat je in de les niet af krijgt, maak je thuis af.",
   "boekje": "Structuurformules tekenen oefen je in het boekje: les 2, opgave 2, 4 en 8, en de gouden sleutel.",
   "einde": "Alice is zo groot geworden dat haar arm uit het raam steekt. Maar de schatkist onder het bed wacht nog…",
   "personages": {
    "D": {
     "naam": "Het Witte Konijn",
     "plaat": "wonderland/platen/alice02a.gif"
    },
    "E": {
     "naam": "De Hoedenmaker",
     "plaat": "wonderland/platen/alice25a.gif"
    },
    "F": {
     "naam": "De Kolderkat",
     "plaat": "wonderland/platen/alice23a.gif"
    },
    "W": {
     "naam": "Bill de Hagedis",
     "plaat": "wonderland/platen/alice11a.gif"
    }
   },
   "hoofdpad": [
    {
     "id": "h1",
     "type": "naam",
     "verhaal": "In de hal van het huisje staat een kast vol potjes. Op het eerste etiket heeft het Konijn alleen een tekening gekrabbeld — de naam is uitgeveegd.",
     "volledig": {
      "atomen": [
       [
        0,
        0,
        "C",
        null
       ],
       [
        1,
        0,
        "C",
        null
       ],
       [
        2,
        0,
        "C",
        null
       ],
       [
        3,
        0,
        "C",
        null
       ],
       [
        4,
        0,
        "C",
        null
       ],
       [
        5,
        0,
        "C",
        null
       ],
       [
        6,
        0,
        "C",
        null
       ],
       [
        1,
        1,
        "C"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        4,
        5,
        1
       ],
       [
        5,
        6,
        1
       ],
       [
        1,
        7,
        1
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Zoek eerst de langste keten. Wat blijft er dan over als zijtak, en op welk C-atoom van de keten zit die?",
     "omweg": "D",
     "goed": "Alice schrijft de naam netjes op een nieuw etiket. De kastdeur klikt open.",
     "parallel": {
      "verhaal": "Op de onderste plank staat nog een potje met een uitgeveegd etiket.",
      "volledig": {
       "atomen": [
        [
         0,
         0,
         "C",
         null
        ],
        [
         1,
         0,
         "C",
         null
        ],
        [
         2,
         0,
         "C",
         null
        ],
        [
         3,
         0,
         "C",
         null
        ],
        [
         4,
         0,
         "C",
         null
        ],
        [
         5,
         0,
         "C",
         null
        ],
        [
         6,
         0,
         "C",
         null
        ],
        [
         7,
         0,
         "C",
         null
        ],
        [
         6,
         1,
         "C"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         6,
         8,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Welke kant van de keten ligt het dichtst bij de zijtak? Begin daar met nummeren.",
      "type": "naam",
      "antw": [
       "2-methyloctaan"
      ],
      "fouten": {
       "7-methyloctaan": "Keten en zijtak kloppen. Nummer nog eens vanaf de andere kant.",
       "methyloctaan": "Op welk C-atoom zit de zijtak? Dat nummer hoort in de naam.",
       "2-methyl-octaan": "Bijna: zijtak en stam staan aan elkaar, zonder streepje."
      },
      "zo": "Langste keten: 8 → <b>octaan</b>. Van rechts genummerd zit de methylgroep op C-atoom 2: <b>2-methyloctaan</b>.",
      "id": "p1"
     },
     "antw": [
      "2-methylheptaan"
     ],
     "fouten": {
      "6-methylheptaan": "Keten en zijtak kloppen. Nummer nog eens vanaf de andere kant.",
      "methylheptaan": "Op welk C-atoom zit de zijtak? Dat nummer hoort in de naam.",
      "2-methyl-heptaan": "Bijna: zijtak en stam staan aan elkaar, zonder streepje.",
      "2-methylhexaan": "Tel de C-atomen in de langste keten nog eens."
     },
     "zo": "Langste keten: 7 C-atomen → <b>heptaan</b>. Zijtak CH₃ → <b>methyl</b>. Van links genummerd zit hij op C-atoom 2: <b>2-methylheptaan</b>."
    },
    {
     "id": "h2",
     "type": "kies",
     "verhaal": "Op een la staat in sierlijke letters: 2,3-dimethylpentaan. In de la liggen zes tekeningen. “Er zitten er een paar tussen die ik zelf heb gemaakt,” mompelt een stemmetje. “En een paar die ik verknoeid heb.”",
     "vraag": "Kies álle tekeningen van 2,3-dimethylpentaan.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ],
         [
          1,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ],
         [
          1,
          6,
          1
         ]
        ]
       },
       "omweg": "F",
       "goed": false
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          2,
          1,
          "C"
         ],
         [
          3,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          2,
          5,
          1
         ],
         [
          3,
          6,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": true
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          1,
          -1,
          "C"
         ],
         [
          2,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          1,
          6,
          1
         ],
         [
          2,
          7,
          1
         ]
        ]
       },
       "omweg": "D",
       "goed": false
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ],
         [
          2,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ],
         [
          2,
          6,
          1
         ]
        ]
       },
       "omweg": "F",
       "goed": true
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ],
         [
          2,
          -1,
          "C"
         ],
         [
          3,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ],
         [
          2,
          6,
          1
         ],
         [
          3,
          7,
          1
         ]
        ]
       },
       "omweg": "F",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ],
         [
          2,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ],
         [
          2,
          6,
          1
         ]
        ]
       },
       "omweg": "D",
       "goed": true
      }
     ],
     "hint": "Bepaal bij elke tekening zelf de naam: langste keten, zijtakken, en nummeren vanaf de kant met de laagste plaatsnummers.",
     "goed": "Alice legt de juiste tekeningen bovenop de la. Die schuift vanzelf dicht — en de trap naar boven verschijnt.",
     "parallel": {
      "verhaal": "Onder aan de trap staat een tweede la, met het etiket 2,4-dimethylhexaan.",
      "vraag": "Kies álle tekeningen van 2,4-dimethylhexaan.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           4,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           1
          ],
          [
           4,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C"
          ],
          [
           4,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           2,
           6,
           1
          ],
          [
           4,
           7,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           1,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           1
          ],
          [
           1,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           3,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           1,
           7,
           1
          ],
          [
           3,
           8,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           4,
           1,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           3,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           1
          ],
          [
           3,
           7,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           3,
           1,
           "C"
          ],
          [
           3,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           1
          ],
          [
           3,
           7,
           1
          ],
          [
           3,
           8,
           1
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Volg bij elke tekening de langste keten, ook om de hoek. Nummer daarna vanaf beide kanten en kies de laagste plaatsnummers.",
      "type": "kies",
      "optieUitleg": {
       "A": "Nummer van beide kanten: hier worden de plaatsnummers 2 en 5.",
       "C": "Hier zitten beide methylgroepen aan hetzelfde C-atoom.",
       "D": "De langste keten is hier 7 lang.",
       "F": "Hier zitten drie methylgroepen."
      },
      "zo": "Twee tekeningen passen: <b>B</b> (van rechts genummerd 2 en 4) en <b>E</b> (de keten loopt aan het eind naar beneden en is 6 lang).",
      "id": "p2"
     },
     "optieUitleg": {
      "A": "Hier zitten beide methylgroepen aan hetzelfde C-atoom.",
      "C": "De langste keten is hier 6 lang.",
      "E": "Hier zitten drie methylgroepen."
     },
     "zo": "Drie tekeningen passen: <b>D</b> (recht), <b>B</b> (gespiegeld: van rechts genummerd ook 2 en 3) en <b>F</b> (met een knik: de keten blijft 5 lang)."
    },
    {
     "id": "h4",
     "type": "naam",
     "verhaal": "In de slaapkamer van het Konijn staat een flesje met twee verschillende zijtakken. Het etiket is half afgescheurd.",
     "volledig": {
      "atomen": [
       [
        0,
        0,
        "C",
        null
       ],
       [
        1,
        0,
        "C",
        null
       ],
       [
        2,
        0,
        "C",
        null
       ],
       [
        3,
        0,
        "C",
        null
       ],
       [
        4,
        0,
        "C",
        null
       ],
       [
        1,
        -1,
        "C"
       ],
       [
        2,
        1,
        "C"
       ],
       [
        2,
        2,
        "C"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        1,
        5,
        1
       ],
       [
        2,
        6,
        1
       ],
       [
        6,
        7,
        1
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Benoem de zijtakken en geef ze een plaatsnummer. In welke volgorde zet je ze in de naam?",
     "omweg": "F",
     "goed": "“Precies zo moet het,” zegt een stemmetje uit de kast. “Eindelijk iemand die kan spellen.”",
     "parallel": {
      "verhaal": "Naast het bed staat nog een flesje met twee soorten zijtakken.",
      "volledig": {
       "atomen": [
        [
         0,
         0,
         "C",
         null
        ],
        [
         1,
         0,
         "C",
         null
        ],
        [
         2,
         0,
         "C",
         null
        ],
        [
         3,
         0,
         "C",
         null
        ],
        [
         4,
         0,
         "C",
         null
        ],
        [
         5,
         0,
         "C",
         null
        ],
        [
         2,
         1,
         "C"
        ],
        [
         2,
         2,
         "C"
        ],
        [
         4,
         -1,
         "C"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         2,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         4,
         8,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Nummer de keten eerst vanaf beide kanten: welke kant geeft de laagste plaatsnummers? Pas daarna kies je de volgorde in de naam.",
      "type": "naam",
      "antw": [
       "4-ethyl-2-methylhexaan"
      ],
      "fouten": {
       "2-methyl-4-ethylhexaan": "Je plaatsnummers kloppen. Kijk nog eens naar de volgorde van de zijtakken in de naam.",
       "3-ethyl-5-methylhexaan": "De volgorde klopt. Nummer nog eens vanaf de andere kant.",
       "5-methyl-3-ethylhexaan": "Kijk naar het nummeren én naar de volgorde van de zijtakken."
      },
      "zo": "Van rechts: methyl op 2, ethyl op 4. Van links zou het 3 en 5 worden: hoger. Ethyl vóór methyl: <b>4-ethyl-2-methylhexaan</b>.",
      "id": "p4"
     },
     "antw": [
      "3-ethyl-2-methylpentaan"
     ],
     "fouten": {
      "2-methyl-3-ethylpentaan": "Je plaatsnummers kloppen. Kijk nog eens naar de volgorde van de zijtakken in de naam.",
      "3-ethyl-4-methylpentaan": "De volgorde klopt. Nummer nog eens vanaf de andere kant.",
      "4-methyl-3-ethylpentaan": "Kijk naar het nummeren én naar de volgorde van de zijtakken."
     },
     "zo": "Van links: methyl op 2, ethyl op 3. Van rechts zou het 3 en 4 worden: hoger. Ethyl komt vóór methyl (alfabet): <b>3-ethyl-2-methylpentaan</b>."
    },
    {
     "id": "h6",
     "type": "kies",
     "verhaal": "Bij het raam staat een flesje met het etiket 4-methylhex-2-yn. Ernaast liggen zes kaartjes.",
     "vraag": "Kies álle kaartjes met de structuurformule van 4-methylhex-2-yn.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          3,
          6,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": false
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          2,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          3
         ],
         [
          4,
          5,
          1
         ],
         [
          2,
          6,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": true
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          4,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          3
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          4,
          6,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": false
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C"
         ],
         [
          3,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          3
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          3,
          6,
          1
         ],
         [
          3,
          7,
          1
         ]
        ]
       },
       "omweg": "F",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          3
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          3,
          6,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": true
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          6,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          3
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          3,
          7,
          1
         ]
        ]
       },
       "omweg": "D",
       "goed": false
      }
     ],
     "hint": "Geef elke tekening zelf een naam. Welke binding zit erin, en vanaf welke kant nummer je?",
     "goed": "Alice drinkt. En groeit. En groeit…",
     "parallel": {
      "verhaal": "Op de vensterbank staat nog een flesje: 5-methylhex-2-een.",
      "vraag": "Kies álle kaartjes met de structuurformule van 5-methylhex-2-een.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           4,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           2
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           4,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           3,
           1,
           "C",
           null
          ],
          [
           3,
           2,
           "C",
           null
          ],
          [
           4,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           2
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           4,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           3,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           2
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           3,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           2
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           4,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           3
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           4,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           4,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           2
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           4,
           7,
           1
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Zoek de langste keten, nummer vanaf de kant die het dichtst bij de dubbele binding zit, en kijk dan waar de zijtak zit.",
      "type": "kies",
      "optieUitleg": {
       "A": "Hier begint de dubbele binding bij C-atoom 3, van welke kant je ook nummert.",
       "C": "Nummer vanaf de kant van de dubbele binding: waar zit de methylgroep dan?",
       "E": "Hier zit een drievoudige binding.",
       "F": "De langste keten is hier 7 lang."
      },
      "zo": "Twee tekeningen passen: <b>D</b> (gespiegeld) en <b>B</b> (met een knik). Binding op 2, methyl op 5.",
      "id": "p6"
     },
     "optieUitleg": {
      "A": "Hier zit een dubbele binding.",
      "C": "Nummer vanaf de kant van de drievoudige binding: waar zit de methylgroep dan?",
      "D": "Hier zitten twee methylgroepen.",
      "F": "De langste keten is hier 7 lang."
     },
     "zo": "Twee tekeningen passen: <b>E</b> (recht) en <b>B</b> (gespiegeld). Nummer steeds vanaf de kant van de drievoudige binding: binding op 2, methyl op 4."
    },
    {
     "id": "h7",
     "type": "formule",
     "verhaal": "In de kelder van het Konijn staat een kraakinstallatie: een lange buis waarin olie in stukken breekt. Op de meter staat:",
     "formule": "C₁₂H₂₆ ⟶ C₉H₂₀ + ?",
     "vraag": "Geef de molecuulformule van de stof op de plaats van het vraagteken.",
     "hint": "Er verdwijnen geen atomen. Hoeveel C- en H-atomen blijven er over?",
     "omweg": "W",
     "goed": "De meter tikt goedkeurend.",
     "parallel": {
      "verhaal": "Op een tweede meter staat:",
      "formule": "C₁₁H₂₄ ⟶ C₇H₁₆ + ?",
      "vraag": "Geef de molecuulformule van de stof op de plaats van het vraagteken.",
      "hint": "Er verdwijnen geen atomen. Hoeveel C- en H-atomen blijven er over?",
      "type": "formule",
      "antw": [
       "C4H8"
      ],
      "fouten": {
       "C4H10": "Tel de H-atomen nog eens: 24 − 16 = ?"
      },
      "zo": "C: 11 − 7 = 4. H: 24 − 16 = 8. Dat is <b>C₄H₈</b>, een buteen.",
      "id": "p7"
     },
     "antw": [
      "C3H6"
     ],
     "fouten": {
      "C3H8": "Tel de H-atomen nog eens: 26 − 20 = ?",
      "C21H46": "Bij kraken breekt een molecuul: de stoffen rechts samen zijn net zo groot als de stof links."
     },
     "zo": "C: 12 − 9 = 3. H: 26 − 20 = 6. Dat is <b>C₃H₆</b>, propeen."
    },
    {
     "id": "h8",
     "type": "naam",
     "verhaal": "Op een etiket: “Decaan, gekraakt tot heptaan en één alkeen.”",
     "vraag": "Geef de naam van het alkeen.",
     "hint": "Bepaal eerst de molecuulformule van het alkeen. Hoeveel C-atomen heeft het?",
     "omweg": "W",
     "goed": "Het Konijn plakt het etiket recht. “Eindelijk een goede naam!”",
     "parallel": {
      "verhaal": "Op een ander etiket: “Dodecaan, gekraakt tot octaan en één onvertakt alkeen met de dubbele binding aan het uiteinde.”",
      "vraag": "Geef de naam van het alkeen.",
      "hint": "Bepaal eerst de molecuulformule van het alkeen. Hoeveel C-atomen heeft het?",
      "type": "naam",
      "antw": [
       "but-1-een"
      ],
      "fouten": {
       "buteen": "Er bestaan meer butenen. Waar zit de dubbele binding?",
       "but-2-een": "De dubbele binding zit aan het uiteinde.",
       "butaan": "Dat is een alkaan. Naast het alkaan ontstaat bij kraken een alkeen."
      },
      "zo": "Dodecaan C₁₂H₂₆ ⟶ octaan C₈H₁₈ + <b>C₄H₈</b>. Onvertakt, dubbele binding aan het uiteinde: <b>but-1-een</b>.",
      "id": "p8"
     },
     "antw": [
      "propeen",
      "prop-1-een"
     ],
     "fouten": {
      "propaan": "Dat is een alkaan. Naast het alkaan ontstaat bij kraken een alkeen.",
      "c3h6": "Dat is de molecuulformule. Welke naam hoort erbij?"
     },
     "goedMaar": {
      "prop-1-een": "Goed! Het plaatsnummer 1 is niet nodig: in propeen kan de dubbele binding maar op één plek zitten."
     },
     "zo": "Decaan C₁₀H₂₂ ⟶ heptaan C₇H₁₆ + <b>C₃H₆</b>. Een alkeen met 3 C-atomen: <b>propeen</b>."
    }
   ],
   "omwegen": {
    "D": {
     "personage": "D",
     "verhaal": "Het Witte Konijn rent de kamer in en struikelt over zijn eigen voeten. “Mijn handschoentjes! Mijn waaier! En meet die keten toch eens goed, Mary Ann!”",
     "voorbeeld": {
      "tekst": "De <b>langste keten</b> bepaalt de stamnaam. Die hoeft niet recht getekend te zijn: hij kan <b>om de hoek</b> lopen. Probeer daarom alle routes van uiteinde tot uiteinde. Wat overblijft, zijn de zijtakken.",
      "structuren": [
       {
        "label": "langste keten: 8 C-atomen, om de hoek",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           1,
           1
          ],
          [
           1,
           2
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           1,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Horizontaal tel je 7 C-atomen. Maar de route die linksonder begint en dan naar rechts loopt, telt er <b>8</b>: stam <b>octaan</b>. Wat overblijft is één CH₃-groep: een <b>methyl</b>. Van onderaf genummerd zit die op C-atoom <b>3</b>: <b>3-methyloctaan</b>."
     },
     "aanleiding": "Het ging mis bij het vinden van de langste keten.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Tel jij maar,” hijgt het Konijn. “Ik heb geen tijd.”",
      "volledig": {
       "atomen": [
        [
         0,
         0,
         "C",
         null
        ],
        [
         1,
         0,
         "C",
         null
        ],
        [
         2,
         0,
         "C",
         null
        ],
        [
         3,
         0,
         "C",
         null
        ],
        [
         4,
         0,
         "C",
         null
        ],
        [
         2,
         1,
         "C"
        ],
        [
         2,
         2,
         "C"
        ],
        [
         2,
         3,
         "C"
        ],
        [
         2,
         4,
         "C"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         2,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         7,
         8,
         1
        ]
       ]
      },
      "vraag": "Hoeveel C-atomen telt de langste keten van dit molecuul?",
      "hint": "Begin bij een uiteinde en volg de keten, ook naar beneden. Probeer elke route.",
      "id": "oD",
      "antw": [
       "7"
      ],
      "fouten": {
       "5": "Dat is de horizontale keten. Probeer ook de route naar beneden.",
       "6": "Tel nog eens: probeer elke route van uiteinde tot uiteinde."
      },
      "zo": "Van links via de route naar beneden: 2 + 1 + 4 = <b>7</b> C-atomen."
     }
    },
    "E": {
     "personage": "E",
     "verhaal": "Uit de kast stapt de Hoedenmaker, met een kopje thee in de ene hand en een liniaal in de andere. “Je telt van de verkeerde kant! Altijd van de kant die het dichtst bij is!”",
     "voorbeeld": {
      "tekst": "Nummer de langste keten vanaf de kant waarbij de plaatsnummers <b>zo laag mogelijk</b> worden. Zit er een dubbele of drievoudige binding in, dan gaat die <b>vóór</b> de zijtakken: de binding krijgt het laagste nummer.",
      "structuren": [
       {
        "label": "2,5-dimethylheptaan",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           4,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           1,
           7,
           1
          ],
          [
           4,
           8,
           1
          ]
         ]
        }
       },
       {
        "label": "4-methylhex-1-een",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           2
          ],
          [
           2,
           6,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Bovenste: van links genummerd 2 en 5, van rechts 3 en 6. Dus <b>2,5-dimethylheptaan</b>. Onderste: van links genummerd krijgt de methylgroep 3, maar de dubbele binding 5. Van rechts krijgt de dubbele binding <b>1</b>. De binding wint: <b>4-methylhex-1-een</b>."
     },
     "aanleiding": "Het ging mis bij het nummeren.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Nog een kopje?” vraagt de Hoedenmaker. “Alleen als je dit plaatsnummer weet.”",
      "volledig": {
       "atomen": [
        [
         0,
         0,
         "C",
         null
        ],
        [
         1,
         0,
         "C",
         null
        ],
        [
         2,
         0,
         "C",
         null
        ],
        [
         3,
         0,
         "C",
         null
        ],
        [
         4,
         0,
         "C",
         null
        ],
        [
         5,
         0,
         "C",
         null
        ],
        [
         6,
         0,
         "C",
         null
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         3
        ],
        [
         5,
         6,
         1
        ]
       ]
      },
      "vraag": "Welk plaatsnummer staat in de naam van deze stof?",
      "hint": "Nummer vanaf de kant die het dichtst bij de drievoudige binding zit.",
      "id": "oE",
      "antw": [
       "2"
      ],
      "fouten": {
       "5": "Je nummerde vanaf links. Probeer de andere kant.",
       "6": "Het plaatsnummer is het nummer van het eerste C-atoom van de binding."
      },
      "zo": "Van rechts genummerd begint de drievoudige binding bij C-atoom <b>2</b>: hept-2-yn."
     }
    },
    "F": {
     "personage": "F",
     "verhaal": "Boven op de kast verschijnt een grijns, en dan de Kolderkat. “Een naam is net een zin,” spint hij. “Alles in de goede volgorde, anders snapt niemand het.”",
     "voorbeeld": {
      "tekst": "Zo bouw je de naam op: <b>plaatsnummer(s) – zijtak – stam</b>. Meer zijtakken van dezelfde soort? Zet er <b>di-</b> (2) of <b>tri-</b> (3) voor. Komma's tussen getallen, een streepje tussen getal en woord. Verschillende soorten zijtakken zet je op <b>alfabet</b>: ethyl vóór methyl. Di- en tri- tellen daarbij niet mee.",
      "structuren": [
       {
        "label": "4-ethyl-2,3-dimethylheptaan",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           2,
           -1,
           "C"
          ],
          [
           3,
           1,
           "C"
          ],
          [
           3,
           2,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           1,
           7,
           1
          ],
          [
           2,
           8,
           1
          ],
          [
           3,
           9,
           1
          ],
          [
           9,
           10,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Langste keten: 7 C-atomen (heptaan). Van links genummerd: methyl op 2 en 3, ethyl op 4. Van rechts zou het 4, 5 en 6 worden: hoger. Ethyl komt vóór methyl: <b>4-ethyl-2,3-dimethylheptaan</b>."
     },
     "aanleiding": "Het ging mis bij het opbouwen van de naam.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“Nu jij,” zegt de Kat, en verdwijnt tot alleen zijn grijns er nog is.",
      "volledig": {
       "atomen": [
        [
         0,
         0,
         "C",
         null
        ],
        [
         1,
         0,
         "C",
         null
        ],
        [
         2,
         0,
         "C",
         null
        ],
        [
         3,
         0,
         "C",
         null
        ],
        [
         4,
         0,
         "C",
         null
        ],
        [
         5,
         0,
         "C",
         null
        ],
        [
         2,
         1,
         "C"
        ],
        [
         3,
         -1,
         "C"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         2,
         6,
         1
        ],
        [
         3,
         7,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Twee zijtakken van dezelfde soort: welk voorvoegsel hoort daarbij? Vergeet de komma en het streepje niet.",
      "id": "oF",
      "antw": [
       "3,4-dimethylhexaan"
      ],
      "fouten": {
       "3,4-methylhexaan": "Twee dezelfde zijtakken: hoe geef je dat aan in de naam?",
       "3-4-dimethylhexaan": "Tussen twee getallen staat een komma.",
       "3,4dimethylhexaan": "Tussen getal en woord staat een streepje.",
       "3,4-dimethyl-hexaan": "Bijna: zijtak en stam staan aan elkaar, zonder streepje."
      },
      "zo": "Twee methylgroepen → <b>dimethyl</b>, op C-atoom 3 en 4: <b>3,4-dimethylhexaan</b>."
     }
    },
    "W": {
     "personage": "W",
     "verhaal": "Bill de hagedis komt de schoorsteen uit, onder het roet. “Kraken? Dat is gewoon breken. En er raakt niks kwijt!”",
     "voorbeeld": {
      "tekst": "Bij <b>kraken</b> breekt een lang alkaan in een korter alkaan en een alkeen. Er verdwijnen <b>geen atomen</b>: links en rechts staan evenveel C- en H-atomen.",
      "uitwerking": "C₈H₁₈ ⟶ C₆H₁₄ + ?. C: 8 − 6 = 2. H: 18 − 14 = 4. De stof is <b>C₂H₄</b>: dat past bij CₙH₂ₙ, een alkeen: <b>etheen</b>."
     },
     "aanleiding": "Bij kraken gaan geen atomen verloren. Bill de hagedis laat zien hoe je de ontbrekende stof vindt.",
     "makkelijk": {
      "id": "oW",
      "type": "formule",
      "verhaal": "“Nu jij,” zegt Bill.",
      "formule": "C₇H₁₆ ⟶ C₅H₁₂ + ?",
      "vraag": "Geef de molecuulformule van de stof op de plaats van het vraagteken.",
      "hint": "Trek de C- en H-atomen van elkaar af.",
      "antw": [
       "C2H4"
      ],
      "zo": "C: 7 − 5 = 2. H: 16 − 12 = 4: <b>C₂H₄</b>, etheen."
     }
    }
   },
   "exit": [
    {
     "tekst": "Op een potje staat:",
     "formule": "2-ethylpropaan",
     "vraag": "Teken de structuur. Hoeveel C-atomen telt de langste keten?",
     "hints": {
      "3": "Volg de keten ook eens de zijtak in.",
      "5": "Tel nog eens: de langste keten mag maar één keer door elk C-atoom lopen."
     },
     "hint": "De langste keten hoeft niet recht getekend te zijn. Probeer alle routes van uiteinde naar uiteinde.",
     "hz": "wl|2|0",
     "antwH": 298993088
    },
    {
     "tekst": "Op een flesje staat:",
     "formule": "4-methylhexaan",
     "vraag": "Teken de structuur en geef de juiste naam. Welk plaatsnummer staat in de juiste naam?",
     "hints": {
      "2": "Tel de C-atomen nog eens vanaf het dichtstbijzijnde uiteinde tot de zijtak.",
      "4": "Je mag de keten ook vanaf de andere kant nummeren."
     },
     "hint": "Nummer de keten zo dat het plaatsnummer van de zijtak zo laag mogelijk is.",
     "hz": "wl|2|1",
     "antwH": 2506732490
    },
    {
     "tekst": "Dit molecuul is getekend zonder H-atomen:",
     "formule": "C–C–C–C=C–C",
     "structuur": {
      "atomen": [
       "C",
       "C",
       "C",
       "C",
       "C",
       "C"
      ],
      "bindingen": [
       1,
       1,
       1,
       2,
       1
      ]
     },
     "vraag": "Geef de naam. Welk plaatsnummer staat in de naam?",
     "hints": {
      "4": "Begin met nummeren aan de kant die het dichtst bij de dubbele binding zit.",
      "5": "Het plaatsnummer is het nummer van het eerste C-atoom van de dubbele binding."
     },
     "hint": "Het plaatsnummer geeft aan bij welk C-atoom de dubbele binding begint. Zo laag mogelijk!",
     "hz": "wl|2|2",
     "antwH": 15561812
    },
    {
     "tekst": "Op het laatste etiket staat:",
     "formule": "methylbutyn",
     "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
     "hints": {
      "7": "Vergeet de H-atomen aan de methylgroep niet.",
      "10": "Een drievoudige binding kost meer H-atomen dan een enkele. Vul elk C-atoom aan tot 4 bindingen.",
      "12": "Dit is geen alkaan: er zit een drievoudige binding in."
     },
     "hint": "Teken eerst de hoofdketen van 4 C-atomen met de drievoudige binding, zet dan de methylgroep erop en vul aan met H.",
     "hz": "wl|2|3",
     "antwH": 1769025573
    }
   ],
   "ster": [
    {
     "tekst": "Op een stoffig potje achter op de plank staat:",
     "formule": "2-propylpentaan",
     "vraag": "Het Konijn heeft hier twee fouten tegelijk gemaakt. Wat is de juiste naam? Vul het plaatsnummer in.",
     "hint": "Zoek eerst de langste keten (die loopt door de zijtak!). Nummer daarna zo dat het plaatsnummer zo laag mogelijk is.",
     "antw": "4",
     "intro": "Achter op de bovenste plank glinstert een gouden slotje, half verstopt achter een stoffig potje."
    }
   ],
   "na": {
    "plaat": "wonderland/platen/alice11a.gif",
    "tekst": [
     "Boven vindt Alice een flesje zonder etiket. Ze drinkt — en groeit, en groeit, tot haar arm uit het raam steekt en haar voet de schoorsteen in.",
     "Pas als ze een koekje eet, krimpt ze weer. Zo klein dat ze tussen de grassprieten het bos in vlucht.",
     "Daar, op een paddenstoel, zit een grote blauwe Rups. Hij neemt de waterpijp uit zijn mond en vraagt langzaam:",
     "“Who… are… YOU?”"
    ]
   },
   "geheimIntro": "Achter op de bovenste plank glinstert een gouden slotje, half verstopt achter een stoffig potje.",
   "kluisIntro": "Onder het bed staat een schatkist met vier draaischijven. Wie hem opent, krijgt een edelsteen. Werk in je schrift en teken waar dat helpt. Als je alle getallen hebt ingevuld, zie je per getal of het klopt."
  },
  {
   "nr": 3,
   "titel": "De Rups",
   "plek": "De Rups",
   "leerdoelOud": "Isomeren herkennen (zelfde molecuulformule, andere structuur); alle isomeren bij een molecuulformule tekenen; herkennen wanneer twee getekende structuurformules dezelfde stof zijn",
   "plaat": "wonderland/platen/alice15a.gif",
   "scenePlaat": "wonderland/platen/alice15a.gif",
   "intro": [
    "Alice is nu zo klein als een duim. Ze kijkt over de rand van een paddenstoel — recht in de ogen van een grote blauwe Rups met een waterpijp.",
    "“Ik weet niet meer wie ik ben,” zegt Alice. “Ik ben nog van dezelfde dingen gemaakt, maar ik ben niet meer dezelfde.” De Rups blaast een kringetje rook. “Dat,” zegt hij, “gaan we uitzoeken.”"
   ],
   "scene": [
    "Alice is nu zo klein als een duim. Ze kijkt over de rand van een paddenstoel — recht in de ogen van een grote blauwe Rups.",
    "“Who… are… YOU?” vraagt de Rups.",
    "“Ik… ik weet het eigenlijk niet meer, meneer,” zegt Alice. “Ik ben vandaag al zo vaak veranderd. Ik ben nog steeds van dezelfde dingen gemaakt, maar ik ben niet meer dezelfde.”",
    "De Rups blaast een kringetje rook. “Dezelfde dingen… en toch een ander? Laat zien dat je begrijpt wat dat betekent. Dan vertel ik je het geheim van de paddenstoel.”"
   ],
   "duur": "Ongeveer 20 minuten. Wat je in de les niet af krijgt, maak je thuis af.",
   "boekje": "Structuurformules tekenen oefen je in het boekje: les 3, opgave 2, 4, 7, 8, 12 en 13, en de gouden sleutel.",
   "einde": "Alice heeft van beide kanten van de paddenstoel een stukje. Maar onder de paddenstoel wacht nog een schatkist…",
   "personages": {
    "G": {
     "naam": "De Rups",
     "plaat": "wonderland/platen/alice15a.gif"
    },
    "H": {
     "naam": "De Hoedenmaker",
     "plaat": "wonderland/platen/alice25a.gif"
    },
    "K": {
     "naam": "De Kolderkat",
     "plaat": "wonderland/platen/alice23a.gif"
    },
    "W": {
     "naam": "De Duif",
     "plaat": null
    }
   },
   "hoofdpad": [
    {
     "id": "h1",
     "type": "indeling",
     "verhaal": "“Who… are… YOU?” vraagt de Rups. Hij legt zes kaartjes neer, met op elk kaartje twee namen. “Zijn dat twee verschillende stoffen met dezelfde dingen erin? Of dezelfde stof met een andere naam? Of hebben ze niets met elkaar te maken?”",
     "vraag": "Wat geldt voor elk paar?",
     "items": [
      "heptaan + 2,3-dimethylpentaan",
      "octaan + oct-1-een",
      "3-methylheptaan + 5-methylheptaan",
      "pent-1-yn + methylbutyn",
      "methylbutaan + 2-methylbut-1-een",
      "1-methylhexaan + heptaan"
     ],
     "keuzes": [
      "isomeren",
      "dezelfde stof",
      "geen isomeren"
     ],
     "hint": "Teken in je schrift bij elke naam de structuur en bepaal de molecuulformule. Hebben twee namen dezelfde structuur, dan zijn ze dezelfde stof.",
     "omweg": "G",
     "goed": "De Rups blaast een kringetje rook. “Hm. Je weet in elk geval wat je ziet.”",
     "parallel": {
      "verhaal": "De Rups schudt de kaartjes en legt er zes nieuwe neer.",
      "vraag": "Wat geldt voor elk paar?",
      "items": [
       "2-ethylhexaan + 3-methylheptaan",
       "nonaan + 2,2-dimethylheptaan",
       "hex-1-yn + hex-1-een",
       "oct-2-yn + oct-3-yn",
       "pent-4-een + pent-1-een",
       "hex-1-een + 2-m3-ethylpent-2-een"
      ],
      "keuzes": [
       "isomeren",
       "dezelfde stof",
       "geen isomeren"
      ],
      "hint": "Bepaal bij elke naam de molecuulformule. Dezelfde formule maar een andere structuur: isomeren. Dezelfde structuur: dezelfde stof.",
      "type": "indeling",
      "rijen": [
       "dezelfde stof",
       "isomeren",
       "geen isomeren",
       "isomeren",
       "dezelfde stof",
       "isomeren"
      ],
      "rijHints": [
       "Teken 2-ethylhexaan. Hoe lang is de langste keten?",
       "Bepaal van allebei de molecuulformule.",
       "Vergelijk de aantallen H-atomen.",
       "Tel bij allebei de C- en H-atomen.",
       "Teken allebei en nummer vanaf beide kanten.",
       "Bepaal van allebei de molecuulformule."
      ],
      "zo": "2-ethylhexaan heeft een keten van 7: dat is 3-methylheptaan → <b>dezelfde stof</b><br>nonaan + 2,2-dimethylheptaan: allebei C₉H₂₀ → <b>isomeren</b><br>hex-1-yn (C₆H₁₀) + hex-1-een (C₆H₁₂) → <b>geen isomeren</b><br>oct-2-yn + oct-3-yn: allebei C₈H₁₄ → <b>isomeren</b><br>pent-4-een is pent-1-een van de andere kant → <b>dezelfde stof</b><br>hex-1-een + 2-m3-ethylpent-2-een: allebei C₆H₁₂ → <b>isomeren</b>",
      "id": "p1"
     },
     "rijen": [
      "isomeren",
      "geen isomeren",
      "dezelfde stof",
      "isomeren",
      "geen isomeren",
      "dezelfde stof"
     ],
     "rijHints": [
      "Bepaal van allebei de molecuulformule.",
      "Vergelijk de aantallen H-atomen.",
      "Teken allebei en nummer vanaf beide kanten.",
      "Tel bij allebei de C- en H-atomen.",
      "Vergelijk de aantallen H-atomen.",
      "Teken 1-methylhexaan. Hoe lang is de langste keten?"
     ],
     "zo": "heptaan + 2,3-dimethylpentaan: allebei C₇H₁₆, andere structuur → <b>isomeren</b><br>octaan (C₈H₁₈) + oct-1-een (C₈H₁₆) → <b>geen isomeren</b><br>5-methylheptaan is 3-methylheptaan van de andere kant → <b>dezelfde stof</b><br>pent-1-yn + methylbutyn: allebei C₅H₈ → <b>isomeren</b><br>methylbutaan (C₅H₁₂) + 2-methylbut-1-een (C₅H₁₀) → <b>geen isomeren</b><br>1-methylhexaan heeft een keten van 7: dat is heptaan → <b>dezelfde stof</b>"
    },
    {
     "id": "h2",
     "type": "getal",
     "verhaal": "“Ik ken een stof met zes koolstofatomen en een drievoudige binding,” zegt de Rups. “Zonder vertakkingen. Maar welke bedoel ik?”",
     "formule": "C₆H₁₀ — onvertakt, alkyn",
     "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
     "hint": "Teken in je schrift alle mogelijkheden en geef elke stof een naam. Hoeveel verschillende namen houd je over?",
     "omweg": "H",
     "goed": "“Precies zoveel,” zegt de Rups. “Niet meer, niet minder.”",
     "parallel": {
      "verhaal": "“En nu met een dubbele binding,” zegt de Rups, “en wat langer.”",
      "formule": "C₈H₁₆ — onvertakt, alkeen",
      "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
      "hint": "Schuif de dubbele binding stap voor stap door de keten en geef elke stof een naam. Welke namen zijn dubbel?",
      "type": "getal",
      "antw": [
       "4"
      ],
      "fouten": {
       "3": "Kan de dubbele binding ook precies in het midden zitten?",
       "5": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
       "6": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
       "7": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam."
      },
      "zo": "oct-1-een, oct-2-een, oct-3-een en oct-4-een. Verder schuiven geeft dezelfde stoffen van de andere kant. Dus <b>4</b>.",
      "id": "p2"
     },
     "antw": [
      "3"
     ],
     "fouten": {
      "2": "Kan de drievoudige binding ook in het midden zitten?",
      "4": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
      "5": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
      "6": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam."
     },
     "zo": "hex-1-yn, hex-2-yn en hex-3-yn. ‘Hex-4-yn’ is hex-2-yn en ‘hex-5-yn’ is hex-1-yn. Dus <b>3</b>."
    },
    {
     "id": "h3",
     "type": "kies",
     "verhaal": "Op de paddenstoel ligt een etiket met een tekening. Eromheen liggen zes andere tekeningen. “Sommige zijn mij,” zegt de Rups, “alleen anders gaan zitten.”",
     "volledig": {
      "atomen": [
       [
        0,
        0,
        "C",
        null
       ],
       [
        1,
        0,
        "C",
        null
       ],
       [
        2,
        0,
        "C",
        null
       ],
       [
        3,
        0,
        "C",
        null
       ],
       [
        4,
        0,
        "C",
        null
       ],
       [
        5,
        0,
        "C",
        null
       ],
       [
        1,
        1,
        "C"
       ],
       [
        2,
        -1,
        "C"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        4,
        5,
        1
       ],
       [
        1,
        6,
        1
       ],
       [
        2,
        7,
        1
       ]
      ]
     },
     "vraag": "Kies álle tekeningen van dezelfde stof als op het etiket.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ],
         [
          3,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          1,
          6,
          1
         ],
         [
          3,
          7,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": false
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          2,
          1
         ],
         [
          2,
          2
         ],
         [
          2,
          3
         ],
         [
          1,
          -1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          2,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          1,
          7,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": true
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          3,
          -1,
          "C"
         ],
         [
          4,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          3,
          6,
          1
         ],
         [
          4,
          7,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": true
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ],
         [
          1,
          2,
          "C"
         ],
         [
          2,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          2,
          7,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          6,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ],
         [
          2,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          1,
          7,
          1
         ],
         [
          2,
          8,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          4,
          1,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ],
         [
          2,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          1,
          6,
          1
         ],
         [
          2,
          7,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": true
      }
     ],
     "hint": "Geef het etiket en elke tekening een systematische naam. Dezelfde naam is dezelfde stof.",
     "goed": "“Allemaal ik,” knikt de Rups. “Hoe ik ook ga zitten.”",
     "parallel": {
      "verhaal": "De Rups kruipt naar een tweede etiket.",
      "volledig": {
       "atomen": [
        [
         0,
         0,
         "C",
         null
        ],
        [
         1,
         0,
         "C",
         null
        ],
        [
         2,
         0,
         "C",
         null
        ],
        [
         3,
         0,
         "C",
         null
        ],
        [
         4,
         0,
         "C",
         null
        ],
        [
         5,
         0,
         "C",
         null
        ],
        [
         1,
         1,
         "C"
        ],
        [
         1,
         -1,
         "C"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         1,
         6,
         1
        ],
        [
         1,
         7,
         1
        ]
       ]
      },
      "vraag": "Kies álle tekeningen van dezelfde stof als op het etiket.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C"
          ],
          [
           2,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           2,
           6,
           1
          ],
          [
           2,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           1,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           1,
           7,
           1
          ],
          [
           1,
           8,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           1,
           -1
          ],
          [
           1,
           1
          ],
          [
           1,
           2
          ],
          [
           1,
           3
          ],
          [
           1,
           4
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           1,
           3,
           1
          ],
          [
           1,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           4,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           1
          ],
          [
           4,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           4,
           1,
           "C"
          ],
          [
           4,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           4,
           6,
           1
          ],
          [
           4,
           7,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           1,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ],
          [
           1,
           6,
           1
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Zoek bij elke tekening de langste keten, ook als die naar beneden loopt. Geef daarna elke tekening een naam.",
      "type": "kies",
      "optieUitleg": {
       "A": "Hier zitten de methylgroepen op C-atoom 3.",
       "B": "De keten is hier 7 lang: dit molecuul heeft meer C-atomen.",
       "D": "Hier zitten de methylgroepen aan twee verschillende C-atomen.",
       "F": "De keten is hier 5 lang: dit molecuul heeft minder C-atomen."
      },
      "zo": "Twee tekeningen passen: <b>E</b> (gespiegeld) en <b>C</b> (de keten loopt naar beneden). Allebei 2,2-dimethylhexaan.",
      "id": "p3"
     },
     "optieUitleg": {
      "A": "Deze heet 2,4-dimethylhexaan: de methylgroepen zitten anders.",
      "D": "De langste keten loopt door de ethylgroep: dit is 3,4-dimethylhexaan.",
      "E": "De keten is hier 7 lang: dit molecuul heeft meer C-atomen."
     },
     "zo": "Drie tekeningen passen: <b>C</b> (gespiegeld), <b>F</b> (met een knik) en <b>B</b> (de keten loopt naar beneden). Ze heten alle drie 2,3-dimethylhexaan."
    },
    {
     "id": "h4",
     "type": "getal",
     "verhaal": "“Ik heb acht koolstofatomen,” zegt de Rups, “en mijn langste keten is zeven lang. Meer zeg ik niet.”",
     "formule": "C₈H₁₈ — langste keten van 7 C-atomen",
     "vraag": "Hoeveel verschillende alkanen passen bij deze beschrijving?",
     "hint": "Zet de zijtak op elke plek van de keten en geef elke structuur een naam. Wordt de keten ergens langer? Zijn er namen dubbel?",
     "omweg": "H",
     "goed": "“Slimme meid,” mompelt de Rups. Het klinkt bijna als een compliment.",
     "parallel": {
      "verhaal": "“Nog eentje. Groter.”",
      "formule": "C₁₀H₂₂ — langste keten van 9 C-atomen",
      "vraag": "Hoeveel verschillende alkanen passen bij deze beschrijving?",
      "hint": "Teken de keten van 9 en zet de zijtak op elke plek. Welke plekken geven dezelfde naam?",
      "type": "getal",
      "antw": [
       "4"
      ],
      "fouten": {
       "3": "Probeer ook plekken dichter bij het midden.",
       "5": "Geef elke structuur een naam: sommige zijn dezelfde stof, of hebben een langere keten.",
       "6": "Geef elke structuur een naam: sommige zijn dezelfde stof, of hebben een langere keten.",
       "7": "Geef elke structuur een naam: sommige zijn dezelfde stof, of hebben een langere keten.",
       "8": "Geef elke structuur een naam: sommige zijn dezelfde stof, of hebben een langere keten."
      },
      "zo": "2-, 3-, 4- en 5-methylnonaan. Verder schuiven geeft dezelfde stoffen van de andere kant. Dus <b>4</b>.",
      "id": "p4"
     },
     "antw": [
      "3"
     ],
     "fouten": {
      "2": "Probeer ook plekken dichter bij het midden.",
      "4": "Geef elke structuur een naam: sommige zijn dezelfde stof, of hebben een langere keten.",
      "5": "Geef elke structuur een naam: sommige zijn dezelfde stof, of hebben een langere keten.",
      "6": "Geef elke structuur een naam: sommige zijn dezelfde stof, of hebben een langere keten."
     },
     "zo": "2-, 3- en 4-methylheptaan. Op C-atoom 1 wordt de keten 8 lang, en 5- en 6- zijn 3- en 2- van de andere kant. Dus <b>3</b>."
    },
    {
     "id": "h7",
     "type": "getal",
     "verhaal": "De Rups blaast een kringetje rook. “Ik kraak heptaan,” zegt hij. “Telkens in precies één alkaan en één alkeen.”",
     "vraag": "Hoeveel verschillende combinaties van molecuulformules zijn er mogelijk?",
     "hint": "Begin met het kleinste alkaan en schrijf de combinaties op een rij.",
     "omweg": "W",
     "goed": "De Rups knikt langzaam. “Jij denkt in rijtjes. Goed zo.”",
     "parallel": {
      "verhaal": "“En nu octaan,” zegt de Rups. “Weer in precies één alkaan en één alkeen.”",
      "vraag": "Hoeveel verschillende combinaties van molecuulformules zijn er mogelijk?",
      "hint": "Begin met het kleinste alkaan en schrijf de combinaties op een rij.",
      "type": "getal",
      "antw": [
       "6"
      ],
      "fouten": {
       "7": "Kan er een alkeen met 1 C-atoom bestaan?"
      },
      "zo": "Het alkaan heeft 1 tot en met 6 C-atomen, het alkeen dan 7 tot en met 2: <b>6</b> combinaties.",
      "id": "p7"
     },
     "antw": [
      "5"
     ],
     "fouten": {
      "6": "Kan er een alkeen met 1 C-atoom bestaan?",
      "7": "Een alkaan en een alkeen met samen 7 C-atomen: niet allebei 7."
     },
     "zo": "CH₄ + C₆H₁₂, C₂H₆ + C₅H₁₀, C₃H₈ + C₄H₈, C₄H₁₀ + C₃H₆ en C₅H₁₂ + C₂H₄: <b>5</b>. Een alkeen met 1 C-atoom bestaat niet."
    },
    {
     "id": "h6",
     "type": "kies",
     "verhaal": "“Laatste vraag,” zegt de Rups, en hij laat zich van de paddenstoel glijden. “Ik ben 2-methylhex-1-een. Wie zijn mijn familieleden: dezelfde dingen, maar een ander?”",
     "vraag": "Kies álle isomeren van 2-methylhex-1-een.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          1,
          6,
          1
         ]
        ]
       },
       "omweg": "G",
       "goed": false
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          6,
          0,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          2
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ]
        ]
       },
       "omweg": "G",
       "goed": true
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C",
          null
         ],
         [
          3,
          2,
          "C",
          null
         ],
         [
          1,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          2
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          1,
          6,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": false
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          4,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          3
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          4,
          6,
          1
         ]
        ]
       },
       "omweg": "G",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          2,
          1,
          "C"
         ],
         [
          2,
          2,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          2,
          5,
          1
         ],
         [
          5,
          6,
          1
         ]
        ]
       },
       "omweg": "G",
       "goed": true
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          1,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          2
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ]
        ]
       },
       "omweg": "G",
       "goed": false
      }
     ],
     "hint": "Bepaal bij elke tekening de molecuulformule en vergelijk met 2-methylhex-1-een. Let op: is het wel een ándere stof?",
     "goed": "De Rups kruipt weg in het gras. “De ene kant maakt je groter,” roept hij nog. “De andere kant kleiner.”",
     "parallel": {
      "verhaal": "Onder de paddenstoel vindt Alice nog een etiket: oct-1-yn.",
      "vraag": "Kies álle isomeren van oct-1-yn.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           7,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           7,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           3
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           4,
           1,
           "C",
           null
          ],
          [
           4,
           2,
           "C",
           null
          ],
          [
           4,
           3,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           3
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C"
          ],
          [
           2,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           3
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           2,
           6,
           1
          ],
          [
           2,
           7,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           3
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           3,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           3
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           3,
           7,
           1
          ]
         ]
        },
        "goed": true
       }
      ],
      "hint": "Een isomeer heeft dezelfde molecuulformule, maar is een andere stof. Controleer dus allebei.",
      "type": "kies",
      "optieUitleg": {
       "A": "C₈H₁₆: twee H-atomen meer.",
       "C": "Dit is oct-1-yn zelf, anders getekend: dezelfde stof, dus geen isomeer.",
       "E": "C₇H₁₂: één C-atoom minder."
      },
      "zo": "Drie isomeren (C₈H₁₄): <b>B</b> (oct-3-yn), <b>D</b> (3,3-dimethylhex-1-yn) en <b>F</b> (4-methylhept-2-yn).",
      "id": "p6"
     },
     "optieUitleg": {
      "A": "C₇H₁₆: twee H-atomen meer.",
      "C": "Dit is 2-methylhex-1-een zelf, anders getekend: dezelfde stof, dus geen isomeer.",
      "D": "C₇H₁₂: twee H-atomen minder.",
      "F": "C₆H₁₂: één C-atoom minder."
     },
     "zo": "Isomeren hebben dezelfde molecuulformule (C₇H₁₄) én zijn een andere stof: <b>B</b> (hept-1-een) en <b>E</b> (3-ethylpent-2-een)."
    }
   ],
   "omwegen": {
    "G": {
     "personage": "G",
     "verhaal": "De Rups haalt de waterpijp uit zijn mond. “Dezelfde… dingen,” zegt hij heel langzaam. “Tel… ze… eerst.”",
     "voorbeeld": {
      "tekst": "<b>Isomeren</b> zijn stoffen met <b>dezelfde molecuulformule</b> maar een <b>andere structuurformule</b>. Het zijn echt verschillende stoffen. Bepaal dus altijd eerst de molecuulformule, en kijk daarna of de structuur anders is.",
      "structuren": [
       {
        "label": "nonaan · C₉H₂₀",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           7,
           0,
           "C",
           null
          ],
          [
           8,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        }
       },
       {
        "label": "3-ethyl-3-methylhexaan · C₉H₂₀",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C"
          ],
          [
           2,
           2,
           "C"
          ],
          [
           2,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           2,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           2,
           8,
           1
          ]
         ]
        }
       },
       {
        "label": "non-1-een · C₉H₁₈",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           7,
           0,
           "C",
           null
          ],
          [
           8,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Nonaan en 3-ethyl-3-methylhexaan hebben allebei <b>C₉H₂₀</b>, met een andere structuur: <b>isomeren</b>. Non-1-een heeft <b>C₉H₁₈</b>: twee H-atomen minder, dus <b>geen</b> isomeer van nonaan."
     },
     "aanleiding": "Het ging mis bij het herkennen van isomeren.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Nu jij,” zegt de Rups.",
      "formule": "een isomeer van decaan",
      "vraag": "Hoeveel H-atomen heeft één molecuul van dit isomeer?",
      "hint": "Een isomeer heeft dezelfde molecuulformule. Wat is de molecuulformule van decaan?",
      "id": "oG",
      "antw": [
       "22"
      ],
      "fouten": {
       "20": "Een isomeer heeft precies dezelfde molecuulformule als decaan.",
       "24": "Een isomeer heeft precies dezelfde molecuulformule als decaan."
      },
      "zo": "Decaan is C₁₀H₂₂. Elk isomeer heeft ook <b>22</b> H-atomen."
     }
    },
    "H": {
     "personage": "H",
     "verhaal": "“Opschuiven! Opschuiven!” roept de Hoedenmaker, en hij schuift een plaats op aan de theetafel. “Zo vind je ze allemaal: één voor één opschuiven, en dan tellen!”",
     "voorbeeld": {
      "tekst": "Zo vind je systematisch alle mogelijkheden: <b>schuif</b> de binding of de zijtak stap voor stap door de keten, en <b>geef elke stof een naam</b>. Twee structuren met dezelfde naam tel je maar één keer.",
      "structuren": [
       {
        "label": "hept-1-een",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        }
       },
       {
        "label": "hept-2-een",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           2
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        }
       },
       {
        "label": "hept-3-een",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           2
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Onvertakte alkenen C₇H₁₄: de dubbele binding kan beginnen bij C-atoom 1, 2 of 3. Bij C-atoom 4 is het hept-3-een vanaf de andere kant. Dus <b>3</b> stoffen.<br>Zo werkt het ook met een zijtak. Alkanen C₉H₂₀ met een langste keten van 8: een methylgroep op C-atoom 2, 3 of 4. Op C-atoom 1 wordt de keten langer, en op C-atoom 5 is het 4-methyloctaan vanaf de andere kant. Ook <b>3</b> stoffen."
     },
     "aanleiding": "Het ging mis bij het systematisch tellen.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Een kopje thee als je dit goed telt,” zegt de Hoedenmaker.",
      "formule": "C₇H₁₂ — onvertakt, alkyn",
      "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
      "hint": "Schuif de drievoudige binding door de keten en geef elke stof een naam.",
      "id": "oH",
      "antw": [
       "3"
      ],
      "fouten": {
       "2": "Kan de drievoudige binding ook in het midden zitten?",
       "4": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
       "5": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
       "6": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam."
      },
      "zo": "hept-1-yn, hept-2-yn en hept-3-yn. Verder schuiven geeft dezelfde stoffen van de andere kant. Dus <b>3</b>."
     }
    },
    "K": {
     "personage": "K",
     "verhaal": "De Kolderkat draait zich om. En nog eens. Dan hangt hij ondersteboven aan een tak. “Ik ben nog steeds dezelfde kat,” grijnst hij. “Hoe je me ook neerlegt.”",
     "voorbeeld": {
      "tekst": "Een molecuul <b>draaien</b>, <b>spiegelen</b> of de keten <b>om de hoek</b> tekenen maakt <b>geen nieuwe stof</b>. Twijfel je of twee tekeningen dezelfde stof zijn? Geef ze allebei een systematische naam: <b>dezelfde naam = dezelfde stof</b>.",
      "structuren": [
       {
        "label": "3-ethylheptaan",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C"
          ],
          [
           2,
           2,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           2,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        }
       },
       {
        "label": "ook 3-ethylheptaan: gespiegeld",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           4,
           -1,
           "C"
          ],
          [
           4,
           -2,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           4,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        }
       },
       {
        "label": "ook 3-ethylheptaan: om de hoek",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           2,
           1
          ],
          [
           2,
           2
          ],
          [
           2,
           3
          ],
          [
           2,
           4
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           2,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "In de derde tekening lijkt de horizontale keten maar 5 lang. Maar de langste keten loopt naar beneden: <b>7</b> C-atomen. Wat overblijft is een ethylgroep op C-atoom <b>3</b>. Dezelfde naam, dus dezelfde stof."
     },
     "aanleiding": "Het ging mis bij het herkennen van dezelfde stof.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“En deze?” vraagt de Kat. Alleen zijn grijns is nog te zien.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         2,
         1
        ],
        [
         2,
         2
        ],
        [
         2,
         3
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         2,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         7,
         8,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Zoek eerst de langste keten: probeer ook de route naar beneden.",
      "id": "oK",
      "antw": [
       "4-ethylheptaan"
      ],
      "fouten": {
       "3-propylhexaan": "Is dit echt de langste keten? Probeer ook de route naar beneden.",
       "4-propylhexaan": "Is dit echt de langste keten? Probeer ook de route naar beneden.",
       "2-ethylheptaan": "Tel de C-atomen in de langste keten nog eens."
      },
      "zo": "De langste keten loopt naar beneden en is <b>7</b> lang. De ethylgroep zit op C-atoom 4: <b>4-ethylheptaan</b>."
     }
    },
    "W": {
     "personage": "W",
     "verhaal": "De duif fladdert op. “Kraken, kraken! Alles in stukjes, maar niks kwijt!”",
     "voorbeeld": {
      "tekst": "Bij kraken breekt een alkaan in een korter <b>alkaan</b> en een <b>alkeen</b>. Een alkeen heeft minstens <b>2</b> C-atomen, een alkaan minstens <b>1</b>.",
      "uitwerking": "Pentaan, C₅H₁₂: CH₄ + C₄H₈, C₂H₆ + C₃H₆ en C₃H₈ + C₂H₄. Dat zijn <b>3</b> combinaties. C₄H₁₀ + ‘CH₂’ kan niet: een alkeen met 1 C-atoom bestaat niet."
     },
     "aanleiding": "Combinaties tellen gaat het best in een rijtje. De duif laat zien hoe.",
     "makkelijk": {
      "id": "oW",
      "type": "getal",
      "verhaal": "“Nu jij,” koert de duif. “Hexaan, in één alkaan en één alkeen.”",
      "vraag": "Hoeveel verschillende combinaties van molecuulformules zijn er mogelijk?",
      "hint": "Het alkaan heeft 1, 2, 3, … C-atomen. Hoeveel blijven er over voor het alkeen?",
      "antw": [
       "4"
      ],
      "fouten": {
       "5": "Kan er een alkeen met 1 C-atoom bestaan?"
      },
      "zo": "CH₄ + C₅H₁₀, C₂H₆ + C₄H₈, C₃H₈ + C₃H₆, C₄H₁₀ + C₂H₄: <b>4</b>."
     }
    }
   },
   "exit": [
    {
     "tekst": "“Ik ben C₅H₁₂,” zegt de Rups. “Teken wie ik allemaal kan zijn.”",
     "formule": "C₅H₁₂",
     "vraag": "Hoeveel isomeren bestaan er met deze molecuulformule?",
     "hints": {
      "2": "Kun je twee zijtakken aan hetzelfde C-atoom hangen?",
      "4": "Sommige zijn dezelfde, alleen anders gaan zitten. Geef ze allemaal een naam.",
      "5": "Sommige zijn dezelfde, alleen anders gaan zitten. Geef ze allemaal een naam."
     },
     "hint": "Begin met de langste keten. Maak de keten dan steeds één C-atoom korter en zet de rest als zijtak.",
     "hz": "wl|3|0",
     "antwH": 1999336050
    },
    {
     "tekst": "Op de paddenstoel liggen zes getekende structuurformules (zonder H-atomen):",
     "structuren": [
      {
       "label": "A",
       "structuur": {
        "atomen": [
         "C",
         "C",
         "C",
         "C",
         "C"
        ],
        "bindingen": [
         1,
         1,
         1,
         1
        ],
        "takken": [
         {
          "bij": 1,
          "n": 1,
          "r": -1
         }
        ]
       }
      },
      {
       "label": "B",
       "structuur": {
        "atomen": [
         "C",
         "C",
         "C",
         "C",
         "C"
        ],
        "bindingen": [
         1,
         1,
         1,
         1
        ],
        "takken": [
         {
          "bij": 3,
          "n": 1,
          "r": 1
         }
        ]
       }
      },
      {
       "label": "C",
       "structuur": {
        "atomen": [
         "C",
         "C",
         "C",
         "C",
         "C"
        ],
        "bindingen": [
         1,
         1,
         1,
         1
        ],
        "takken": [
         {
          "bij": 2,
          "n": 1,
          "r": -1
         }
        ]
       }
      },
      {
       "label": "D",
       "structuur": {
        "atomen": [
         "C",
         "C",
         "C",
         "C"
        ],
        "bindingen": [
         1,
         1,
         1
        ],
        "takken": [
         {
          "bij": 1,
          "n": 1,
          "r": -1
         },
         {
          "bij": 2,
          "n": 1,
          "r": 1
         }
        ]
       }
      },
      {
       "label": "E",
       "structuur": {
        "atomen": [
         "C",
         "C",
         "C",
         "C"
        ],
        "bindingen": [
         1,
         1,
         1
        ],
        "takken": [
         {
          "bij": 1,
          "n": 2,
          "r": 1
         }
        ]
       }
      },
      {
       "label": "F",
       "structuur": {
        "atomen": [
         "C",
         "C",
         "C",
         "C"
        ],
        "bindingen": [
         1,
         1,
         1
        ],
        "takken": [
         {
          "bij": 1,
          "n": 1,
          "r": -1
         },
         {
          "bij": 1,
          "n": 1,
          "r": 1
         }
        ]
       }
      }
     ],
     "vraag": "Hoeveel verschillende stoffen zijn het?",
     "hints": {
      "5": "Kijk bij E goed naar de langste keten.",
      "6": "Benoem elke structuurformule. Dezelfde naam = dezelfde stof."
     },
     "hint": "Benoem elke structuurformule. Dezelfde naam = dezelfde stof.",
     "hz": "wl|3|1",
     "antwH": 328480456
    },
    {
     "tekst": "De Rups wil alleen onvertakte ketens zien:",
     "formule": "C₆H₁₂ — onvertakt, alkeen",
     "vraag": "Hoeveel onvertakte alkenen met deze formule bestaan er?",
     "hints": {
      "2": "De dubbele binding kan op meer plekken zitten dan je denkt. Probeer ook het midden van de keten.",
      "4": "Hex-4-een is hex-2-een, vanaf de andere kant genummerd.",
      "5": "Hex-4-een is hex-2-een, vanaf de andere kant genummerd."
     },
     "hint": "Schuif de dubbele binding stap voor stap door de keten en geef elke stof een naam.",
     "hz": "wl|3|2",
     "antwH": 1387093932
    },
    {
     "tekst": "“Raad eens,” zegt de Rups:",
     "formule": "alkaan · 7 C-atomen · langste keten 5 · precies twee methylgroepen",
     "vraag": "Hoeveel alkanen passen bij deze beschrijving?",
     "hints": {
      "3": "Twee methylgroepen mogen ook aan hetzelfde C-atoom.",
      "5": "Controleer met de naam: 3,4-dimethylpentaan heet eigenlijk anders.",
      "6": "Controleer met de naam: sommige combinaties zijn dezelfde stof, vanaf de andere kant genummerd."
     },
     "hint": "Teken de keten van 5 C-atomen en probeer systematisch alle plekken voor twee methylgroepen. Benoem ze om dubbelen te vinden.",
     "hz": "wl|3|3",
     "antwH": 3769577430
    }
   ],
   "ster": [
    {
     "tekst": "De Rups blaast een laatste kringetje:",
     "formule": "C₅H₁₀ — alkenen, óók vertakt, géén ringen",
     "vraag": "Hoeveel van zulke alkenen bestaan er?",
     "hint": "Combineer alles: onvertakte ketens met de dubbele binding op verschillende plekken, én ketens van 4 met een methylgroep. Benoem elke stof.",
     "antw": "5",
     "intro": "In de hoed van de paddenstoel zit een gouden slotje verstopt. Het is maar voor heel weinig mensen te openen."
    }
   ],
   "na": {
    "plaat": "wonderland/platen/alice23a.gif",
    "tekst": [
     "“Hm,” zegt de Rups tevreden. “Eén kant van de paddenstoel maakt je groter. De andere kant kleiner. Dezelfde paddenstoel — een ander effect.”",
     "Hij kruipt weg in het gras. Alice breekt van beide kanten een stukje af en loopt verder het bos in.",
     "Dan ziet ze iets vreemds in een boom. Eerst alleen een grijns.",
     "Daarna, heel langzaam, de rest van een kat."
    ]
   },
   "geheimIntro": "In de hoed van de paddenstoel zit een gouden slotje verstopt. Het is maar voor heel weinig mensen te openen.",
   "kluisIntro": "Aan de voet van de paddenstoel staat een schatkist met vier draaischijven. Wie hem opent, krijgt een edelsteen. Werk in je schrift en teken systematisch. Als je alle getallen hebt ingevuld, zie je per getal of het klopt."
  },
  {
   "nr": 4,
   "titel": "De Kolderkat",
   "plek": "De Kolderkat",
   "leerdoelOud": "Ringstructuren en benzeen (beide notaties) herkennen en benoemen; hoekpuntnotatie lezen: wél H waar geen substituent zit, één H minder waar wel een substituent zit",
   "plaat": "wonderland/platen/alice23a.gif",
   "scenePlaat": "wonderland/platen/alice23a.gif",
   "intro": [
    "Op een tak zit een kat, met een grijns van oor tot oor. “Wilt u me alstublieft zeggen welke kant ik op moet?” vraagt Alice.",
    "“Dat hangt er nogal van af waar je naartoe wilt,” zegt de Kat. “In mijn wereld tekenen we trouwens niet wat iedereen allang weet. Maar dat betekent niet dat het er niet is.”"
   ],
   "scene": [
    "Op een tak zit een kat, met een grijns van oor tot oor.",
    "“Wilt u me alstublieft zeggen welke kant ik op moet?” vraagt Alice. “Dat hangt er nogal van af waar je naartoe wilt,” zegt de Kat.",
    "En dan begint hij te verdwijnen. Eerst het puntje van zijn staart, dan zijn poten, dan zijn lijf. Tot alleen de grijns nog in de lucht hangt.",
    "“In mijn wereld,” zegt de grijns, “tekenen we niet wat iedereen allang weet. Maar dat betekent niet dat het er niet is.”"
   ],
   "duur": "Ongeveer 25 minuten. Wat je in de les niet af krijgt, maak je thuis af.",
   "boekje": "Structuurformules tekenen oefen je in het boekje: les 4, opgave 3, 9 en 14, en de gouden sleutel.",
   "einde": "De grijns is weg. Maar onder de boom wacht nog een schatkist…",
   "personages": {
    "R": {
     "naam": "De Kolderkat",
     "plaat": "wonderland/platen/alice23a.gif"
    },
    "B": {
     "naam": "De Rups",
     "plaat": "wonderland/platen/alice15a.gif"
    },
    "N": {
     "naam": "De Hoedenmaker",
     "plaat": "wonderland/platen/alice25a.gif"
    }
   },
   "hoofdpad": [
    {
     "id": "h1",
     "type": "kies",
     "verhaal": "Op een tak zit een kat met een grijns van oor tot oor. Onder de boom liggen zes tekeningen in het gras. “Eén stof,” zegt de Kat, “maar ik teken hem op verschillende manieren. En ik heb er een paar valse tussen gelegd.”",
     "vraag": "Kies álle tekeningen van cyclohexaan.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          -1
         ],
         [
          0.866,
          -0.5
         ],
         [
          0.866,
          0.5
         ],
         [
          0,
          1
         ],
         [
          -0.866,
          0.5
         ],
         [
          -0.866,
          -0.5
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          0,
          1
         ]
        ]
       },
       "omweg": "R",
       "goed": true
      },
      {
       "label": "B",
       "skelet": {
        "soort": "ring",
        "n": 6,
        "cirkel": true
       },
       "omweg": "B",
       "goed": false
      },
      {
       "label": "C",
       "skelet": {
        "soort": "ring",
        "n": 6
       },
       "omweg": "R",
       "goed": true
      },
      {
       "label": "D",
       "skelet": {
        "soort": "ring",
        "n": 5
       },
       "omweg": "R",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ]
        ]
       },
       "omweg": "R",
       "goed": false
      },
      {
       "label": "F",
       "skelet": {
        "soort": "ring",
        "n": 6,
        "takken": [
         {
          "bij": 0,
          "lengte": 1
         }
        ]
       },
       "omweg": "R",
       "goed": false
      }
     ],
     "hint": "Tel bij elke tekening de C-atomen, ook de hoekpunten. Is het een ring? En zitten er dubbele bindingen in?",
     "goed": "De Kat knikt. “Met of zonder letters: het blijft dezelfde ring.”",
     "parallel": {
      "verhaal": "De Kat veegt de tekeningen weg en legt er zes nieuwe neer. “En nu benzeen.”",
      "vraag": "Kies álle tekeningen van benzeen.",
      "opties": [
       {
        "label": "A",
        "skelet": {
         "soort": "ring",
         "n": 6
        },
        "goed": false
       },
       {
        "label": "B",
        "skelet": {
         "soort": "ring",
         "n": 6,
         "cirkel": true
        },
        "goed": true
       },
       {
        "label": "C",
        "skelet": {
         "soort": "ring",
         "n": 6,
         "dubbel": [
          0,
          2,
          4
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "skelet": {
         "soort": "ring",
         "n": 6,
         "dubbel": [
          0
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           -1
          ],
          [
           0.866,
           -0.5
          ],
          [
           0.866,
           0.5
          ],
          [
           0,
           1
          ],
          [
           -0.866,
           0.5
          ],
          [
           -0.866,
           -0.5
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           2
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           2
          ],
          [
           5,
           0,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "F",
        "skelet": {
         "soort": "ring",
         "n": 6,
         "dubbel": [
          0,
          2
         ]
        },
        "goed": false
       }
      ],
      "hint": "Benzeen is een zesring met drie dubbele bindingen. Een cirkel in de ring betekent hetzelfde.",
      "type": "kies",
      "optieUitleg": {
       "A": "Geen dubbele bindingen: dit is cyclohexaan.",
       "D": "Maar één dubbele binding in de ring.",
       "F": "Maar twee dubbele bindingen in de ring."
      },
      "zo": "Drie tekeningen passen: <b>B</b> (met cirkel), <b>C</b> (drie dubbele bindingen) en <b>E</b> (volledig). Allemaal benzeen, C₆H₆.",
      "id": "p1"
     },
     "optieUitleg": {
      "B": "De cirkel staat voor drie dubbele bindingen: dit is benzeen.",
      "D": "Deze ring heeft 5 C-atomen.",
      "E": "Dit is een keten, geen ring.",
      "F": "Aan deze ring zit nog een C-atoom vast: een methylgroep."
     },
     "zo": "Twee tekeningen passen: <b>A</b> (volledig, met alle atomen) en <b>C</b> (hoekpuntnotatie). Allebei een ring van 6 C-atomen zonder dubbele bindingen."
    },
    {
     "id": "h2",
     "type": "getal",
     "verhaal": "Dan begint de Kat te verdwijnen. Eerst zijn staart, dan zijn poten. Op de tak blijft een tekening achter — alleen lijnen.",
     "skelet": {
      "soort": "ring",
      "n": 4,
      "takken": [
       {
        "bij": 0,
        "lengte": 3
       }
      ]
     },
     "vraag": "Hoeveel H-atomen heeft dit molecuul?",
     "hint": "Ga elk hoekpunt en elk uiteinde langs: hoeveel bindingen heeft dit C-atoom al? Vul aan tot 4 met H.",
     "omweg": "R",
     "goed": "“Precies,” zegt de grijns. “Je ziet ze niet, maar ze zijn er wel.”",
     "parallel": {
      "verhaal": "Verderop in de boom hangt nog een tekening.",
      "skelet": {
       "soort": "ring",
       "n": 6,
       "cirkel": true,
       "takken": [
        {
         "bij": 0,
         "lengte": 3
        }
       ]
      },
      "vraag": "Hoeveel H-atomen heeft dit molecuul?",
      "hint": "Op elk hoekpunt zit een C-atoom. Hoeveel H heeft een C-atoom in een benzeenring? En op het hoekpunt met de zijtak?",
      "type": "getal",
      "antw": [
       "12"
      ],
      "fouten": {
       "5": "Vergeet de H-atomen aan de zijtak niet.",
       "7": "Vergeet de H-atomen aan de zijtak niet.",
       "13": "Op het ring-C-atoom met de zijtak zit geen H.",
       "17": "Dit is een benzeenring: hoeveel H heeft elk ring-C-atoom?",
       "18": "Dit is een benzeenring: hoeveel H heeft elk ring-C-atoom?"
      },
      "zo": "Ring: 5 C-atomen met 1 H, het C-atoom met de zijtak 0 H = 5. Propylgroep: 7. Samen <b>12</b> (C₉H₁₂).",
      "zoH": true,
      "id": "p2"
     },
     "antw": [
      "14"
     ],
     "fouten": {
      "7": "Tel ook de H-atomen aan de ring.",
      "8": "Vergeet de H-atomen aan de zijtak niet.",
      "15": "Op het ring-C-atoom met de zijtak zit één H minder.",
      "16": "Op het ring-C-atoom met de zijtak zit één H minder."
     },
     "zo": "Ring: 3 C-atomen met 2 H en 1 C-atoom met 1 H = 7. Propylgroep: 2 + 2 + 3 = 7. Samen <b>14</b> (C₇H₁₄).",
     "zoH": true
    },
    {
     "id": "h3",
     "type": "naam",
     "verhaal": "Alleen de grijns hangt nog in de lucht. “Hoe heet ik?” vraagt hij, en hij tekent zichzelf.",
     "skelet": {
      "soort": "ring",
      "n": 6,
      "takken": [
       {
        "bij": 1,
        "lengte": 3
       }
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Tel de hoekpunten van de ring. Welk voorvoegsel hoort bij een ring? En hoe lang is de zijtak?",
     "omweg": "N",
     "goed": "De grijns wordt nog breder. “Zo heet ik inderdaad.”",
     "parallel": {
      "verhaal": "“En mijn neef?” De grijns tekent nog een ring.",
      "skelet": {
       "soort": "ring",
       "n": 7,
       "takken": [
        {
         "bij": 2,
         "lengte": 1
        }
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Tel de hoekpunten van de ring nog eens zorgvuldig. Welke zijtak zit eraan?",
      "type": "naam",
      "antw": [
       "methylcycloheptaan",
       "1-methylcycloheptaan"
      ],
      "goedMaar": {
       "1-methylcycloheptaan": "Goed! Het plaatsnummer 1 is niet nodig: bij één zijtak aan een ring is er maar één plek mogelijk."
      },
      "fouten": {
       "methylcyclohexaan": "Tel de hoekpunten van de ring nog eens.",
       "methylcyclooctaan": "Tel de hoekpunten van de ring nog eens.",
       "methylheptaan": "Het is een ring: welk voorvoegsel hoort daarbij?",
       "ethylcycloheptaan": "Hoe lang is de zijtak?"
      },
      "zo": "Ring van 7 C-atomen: <b>cycloheptaan</b>. Zijtak: <b>methyl</b>. Dus <b>methylcycloheptaan</b>.",
      "zoH": true,
      "id": "p3"
     },
     "antw": [
      "propylcyclohexaan",
      "1-propylcyclohexaan"
     ],
     "goedMaar": {
      "1-propylcyclohexaan": "Goed! Het plaatsnummer 1 is niet nodig: bij één zijtak aan een ring is er maar één plek mogelijk."
     },
     "fouten": {
      "propylhexaan": "Het is een ring: welk voorvoegsel hoort daarbij?",
      "propylbenzeen": "Zie je een cirkel of dubbele bindingen in de ring?",
      "propylcyclohexeen": "Zitten er dubbele bindingen in de ring?",
      "propylcyclopentaan": "Tel de hoekpunten van de ring nog eens.",
      "propylcycloheptaan": "Tel de hoekpunten van de ring nog eens.",
      "ethylcyclohexaan": "Hoe lang is de zijtak?",
      "butylcyclohexaan": "Hoe lang is de zijtak?",
      "cyclohexylpropaan": "De ring is hier de stam; de zijtak komt ervoor."
     },
     "zo": "Ring van 6 C-atomen zonder dubbele bindingen: <b>cyclohexaan</b>. Zijtak van 3 C-atomen: <b>propyl</b>. Eén zijtak, dus geen plaatsnummer nodig: <b>propylcyclohexaan</b>.",
     "zoH": true
    },
    {
     "id": "h4",
     "type": "naam",
     "verhaal": "“Welke kant moet ik op?” vraagt Alice. “Dat hangt ervan af waar je heen wilt,” zegt de grijns, en hij tekent een ring met twee zijtakken.",
     "skelet": {
      "soort": "ring",
      "n": 6,
      "cirkel": true,
      "takken": [
       {
        "bij": 0,
        "lengte": 2
       },
       {
        "bij": 4,
        "lengte": 2
       }
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Geef een zijtak nummer 1 en tel rond de ring. Welke kant op geeft de laagste plaatsnummers?",
     "omweg": "N",
     "goed": "“Die kant op dus,” zegt de grijns. “Naar de Hoedenmaker. Of naar de Maartse Haas. Ze zijn allebei gek.”",
     "parallel": {
      "verhaal": "Op de stam van de boom staat nog een ring gekrast.",
      "skelet": {
       "soort": "ring",
       "n": 5,
       "takken": [
        {
         "bij": 0,
         "lengte": 2
        },
        {
         "bij": 4,
         "lengte": 2
        }
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Geef een zijtak nummer 1. Tel de kant op rond de ring waarmee je het snelst bij de andere zijtak bent.",
      "type": "naam",
      "antw": [
       "1,2-diethylcyclopentaan"
      ],
      "fouten": {
       "1,5-diethylcyclopentaan": "Tel de andere kant op rond de ring.",
       "1,2-ethylcyclopentaan": "Twee dezelfde zijtakken: hoe geef je dat aan in de naam?",
       "diethylcyclopentaan": "Waar zitten de ethylgroepen? Die plaatsnummers horen in de naam.",
       "1,2-diethylpentaan": "Het is een ring: welk voorvoegsel hoort daarbij?"
      },
      "zo": "Vijfring: <b>cyclopentaan</b>. De twee ethylgroepen zitten aan C-atomen naast elkaar: <b>1,2-diethylcyclopentaan</b>.",
      "id": "p4"
     },
     "antw": [
      "1,3-diethylbenzeen"
     ],
     "fouten": {
      "1,5-diethylbenzeen": "Tel de andere kant op rond de ring.",
      "1,3-ethylbenzeen": "Twee dezelfde zijtakken: hoe geef je dat aan in de naam?",
      "diethylbenzeen": "Waar zitten de ethylgroepen? Die plaatsnummers horen in de naam.",
      "1,3-diethylcyclohexaan": "Kijk naar de ring: welke stamnaam hoort bij deze ring?",
      "1,3-dimethylbenzeen": "Hoe lang zijn de zijtakken?",
      "1-3-diethylbenzeen": "Tussen twee getallen staat een komma."
     },
     "zo": "De cirkel maakt het een benzeenring. Twee ethylgroepen → <b>diethyl</b>. Geef de bovenste nummer 1 en tel tegen de klok in: de andere zit op 3 (met de klok mee zou het 5 zijn). <b>1,3-diethylbenzeen</b>."
    },
    {
     "id": "h5",
     "type": "kies",
     "verhaal": "“Ben je een goede kijker?” vraagt de grijns. Op het gras liggen zes tekeningen: sommige met letters, sommige alleen met lijnen.",
     "vraag": "Kies álle tekeningen van 1,2-dimethylcyclobutaan.",
     "opties": [
      {
       "label": "A",
       "skelet": {
        "soort": "ring",
        "n": 4,
        "takken": [
         {
          "bij": 0,
          "lengte": 1
         },
         {
          "bij": 1,
          "lengte": 1
         }
        ]
       },
       "omweg": "R",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          1,
          1
         ],
         [
          0,
          1
         ],
         [
          -1,
          0
         ],
         [
          2,
          0
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          0,
          1
         ],
         [
          0,
          4,
          1
         ],
         [
          1,
          5,
          1
         ]
        ]
       },
       "omweg": "R",
       "goed": true
      },
      {
       "label": "C",
       "skelet": {
        "soort": "ring",
        "n": 4,
        "takken": [
         {
          "bij": 0,
          "lengte": 1
         },
         {
          "bij": 2,
          "lengte": 1
         }
        ]
       },
       "omweg": "R",
       "goed": false
      },
      {
       "label": "D",
       "skelet": {
        "soort": "ring",
        "n": 4,
        "takken": [
         {
          "bij": 2,
          "lengte": 1
         },
         {
          "bij": 3,
          "lengte": 1
         }
        ]
       },
       "omweg": "R",
       "goed": true
      },
      {
       "label": "E",
       "skelet": {
        "soort": "ring",
        "n": 4,
        "takken": [
         {
          "bij": 0,
          "lengte": 1,
          "hoek": -35
         },
         {
          "bij": 0,
          "lengte": 1,
          "hoek": 35
         }
        ]
       },
       "omweg": "R",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          1,
          1
         ],
         [
          0,
          1
         ],
         [
          -1,
          0
         ],
         [
          2,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          0,
          1
         ],
         [
          0,
          4,
          1
         ],
         [
          2,
          5,
          1
         ]
        ]
       },
       "omweg": "R",
       "goed": false
      }
     ],
     "hint": "Zoek bij elke tekening de ring en de methylgroepen. Zitten de methylgroepen aan C-atomen die naast elkaar liggen?",
     "goed": "“Met letters of zonder,” zegt de grijns. “Jij ziet het toch.”",
     "parallel": {
      "verhaal": "De grijns legt nog zes tekeningen neer.",
      "vraag": "Kies álle tekeningen van 1,3-dimethylcyclobutaan.",
      "opties": [
       {
        "label": "A",
        "skelet": {
         "soort": "ring",
         "n": 4,
         "takken": [
          {
           "bij": 0,
           "lengte": 1
          },
          {
           "bij": 1,
           "lengte": 1
          }
         ]
        },
        "goed": false
       },
       {
        "label": "B",
        "skelet": {
         "soort": "ring",
         "n": 4,
         "takken": [
          {
           "bij": 1,
           "lengte": 1
          },
          {
           "bij": 3,
           "lengte": 1
          }
         ]
        },
        "goed": true
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           1,
           1
          ],
          [
           0,
           1
          ],
          [
           -1,
           0
          ],
          [
           2,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           0,
           1
          ],
          [
           0,
           4,
           1
          ],
          [
           2,
           5,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "skelet": {
         "soort": "ring",
         "n": 4,
         "takken": [
          {
           "bij": 0,
           "lengte": 1,
           "hoek": -35
          },
          {
           "bij": 0,
           "lengte": 1,
           "hoek": 35
          }
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           1,
           1
          ],
          [
           0,
           1
          ],
          [
           -1,
           0
          ],
          [
           2,
           0
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           0,
           1
          ],
          [
           0,
           4,
           1
          ],
          [
           1,
           5,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "F",
        "skelet": {
         "soort": "ring",
         "n": 4,
         "takken": [
          {
           "bij": 0,
           "lengte": 1
          },
          {
           "bij": 2,
           "lengte": 1
          }
         ]
        },
        "goed": true
       }
      ],
      "hint": "Bij 1,3 zitten de twee methylgroepen aan C-atomen die tegenover elkaar liggen in de vierring.",
      "type": "kies",
      "optieUitleg": {
       "A": "Hier zitten de methylgroepen aan C-atomen naast elkaar: 1,2.",
       "D": "Hier zitten beide methylgroepen aan hetzelfde C-atoom.",
       "E": "Volledig getekend, maar de methylgroepen zitten naast elkaar: 1,2."
      },
      "zo": "Drie tekeningen passen: <b>B</b> en <b>F</b> (hoekpuntnotatie) en <b>C</b> (volledig). De methylgroepen zitten steeds tegenover elkaar in de vierring.",
      "id": "p5"
     },
     "optieUitleg": {
      "C": "Hier zitten de methylgroepen aan C-atomen tegenover elkaar: 1,3.",
      "E": "Hier zitten beide methylgroepen aan hetzelfde C-atoom.",
      "F": "Volledig getekend, maar de methylgroepen zitten tegenover elkaar: 1,3."
     },
     "zo": "Drie tekeningen passen: <b>A</b> en <b>D</b> (hoekpuntnotatie, gedraaid) en <b>B</b> (volledig). Steeds zitten de methylgroepen aan twee C-atomen die naast elkaar liggen."
    },
    {
     "id": "h6",
     "type": "kies",
     "verhaal": "Voordat de grijns helemaal verdwijnt, laat hij een briefje vallen: “C₈H₁₆. Wie past in mijn formule?”",
     "vraag": "Kies álle tekeningen met de molecuulformule C₈H₁₆.",
     "opties": [
      {
       "label": "A",
       "skelet": {
        "soort": "ring",
        "n": 5,
        "takken": [
         {
          "bij": 0,
          "lengte": 3
         }
        ]
       },
       "omweg": "B",
       "goed": true
      },
      {
       "label": "B",
       "skelet": {
        "soort": "ring",
        "n": 6,
        "cirkel": true,
        "takken": [
         {
          "bij": 0,
          "lengte": 2
         },
         {
          "bij": 2,
          "lengte": 1
         }
        ]
       },
       "omweg": "B",
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          6,
          0,
          "C",
          null
         ],
         [
          7,
          0,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ]
        ]
       },
       "omweg": "B",
       "goed": true
      },
      {
       "label": "D",
       "skelet": {
        "soort": "ring",
        "n": 6,
        "takken": [
         {
          "bij": 0,
          "lengte": 1
         },
         {
          "bij": 1,
          "lengte": 1
         }
        ]
       },
       "omweg": "B",
       "goed": true
      },
      {
       "label": "E",
       "skelet": {
        "soort": "ring",
        "n": 3,
        "takken": [
         {
          "bij": 0,
          "lengte": 1
         },
         {
          "bij": 1,
          "lengte": 1
         }
        ]
       },
       "omweg": "B",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ],
         [
          6,
          0,
          "C",
          null
         ],
         [
          7,
          0,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ]
        ]
       },
       "omweg": "B",
       "goed": false
      }
     ],
     "hint": "Bepaal bij elke tekening het aantal C- en H-atomen. Denk bij de hoekpuntnotatie aan de H-atomen die je niet ziet.",
     "goed": "De grijns verdwijnt. Alleen zijn stem blijft nog even hangen: “Een ring of een dubbele binding — allebei kosten ze twee H.”",
     "parallel": {
      "verhaal": "Op de achterkant van het briefje: “C₉H₁₈.”",
      "vraag": "Kies álle tekeningen met de molecuulformule C₉H₁₈.",
      "opties": [
       {
        "label": "A",
        "skelet": {
         "soort": "ring",
         "n": 6,
         "takken": [
          {
           "bij": 0,
           "lengte": 3
          }
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "skelet": {
         "soort": "ring",
         "n": 6,
         "cirkel": true,
         "takken": [
          {
           "bij": 0,
           "lengte": 1
          },
          {
           "bij": 2,
           "lengte": 1
          },
          {
           "bij": 4,
           "lengte": 1
          }
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           7,
           0,
           "C",
           null
          ],
          [
           8,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           2
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ],
          [
           6,
           0,
           "C",
           null
          ],
          [
           7,
           0,
           "C",
           null
          ],
          [
           8,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "skelet": {
         "soort": "ring",
         "n": 6,
         "takken": [
          {
           "bij": 0,
           "lengte": 2
          },
          {
           "bij": 1,
           "lengte": 1
          }
         ]
        },
        "goed": true
       },
       {
        "label": "F",
        "skelet": {
         "soort": "ring",
         "n": 5,
         "takken": [
          {
           "bij": 0,
           "lengte": 3
          }
         ]
        },
        "goed": false
       }
      ],
      "hint": "Tel de C-atomen en de H-atomen. Een ring en een dubbele binding kosten allebei twee H ten opzichte van het alkaan.",
      "type": "kies",
      "optieUitleg": {
       "B": "C₉H₁₂: in een benzeenring heeft elk C-atoom hoogstens 1 H.",
       "D": "C₉H₂₀: zonder ring of dubbele binding heeft een stof 2 H meer.",
       "F": "C₈H₁₆: tel de C-atomen nog eens."
      },
      "zo": "Drie tekeningen passen: <b>A</b> (propylcyclohexaan), <b>E</b> (1-ethyl-2-methylcyclohexaan) en <b>C</b> (non-2-een), allemaal C₉H₁₈.",
      "id": "p6"
     },
     "optieUitleg": {
      "B": "C₉H₁₂: een benzeenring heeft veel minder H-atomen, en hier zijn het 9 C-atomen.",
      "E": "C₅H₁₀: tel de C-atomen nog eens.",
      "F": "C₈H₁₈: zonder ring of dubbele binding heeft een stof 2 H meer."
     },
     "zo": "Drie tekeningen passen: <b>A</b> (propylcyclopentaan), <b>D</b> (1,2-dimethylcyclohexaan) en <b>C</b> (oct-2-een). Een ring en een dubbele binding kosten allebei 2 H: C₈H₁₈ − 2 H = C₈H₁₆."
    },
    {
     "id": "h7",
     "type": "vergelijking",
     "verhaal": "De Kat verschijnt op een tak, eerst alleen zijn grijns. “Methylbenzeen met waterstof,” zegt hij, “wordt methylcyclohexaan.”",
     "vraag": "Maak de reactievergelijking kloppend.",
     "links": [
      {
       "f": "C₇H₈",
       "a": {
        "C": 7,
        "H": 8
       }
      },
      {
       "f": "H₂",
       "a": {
        "H": 2
       }
      }
     ],
     "rechts": [
      {
       "f": "C₇H₁₄",
       "a": {
        "C": 7,
        "H": 14
       }
      }
     ],
     "hint": "Tel de H-atomen links en rechts. Hoeveel moleculen H₂ zijn er nodig?",
     "omweg": "Q",
     "goed": "De grijns wordt nog breder.",
     "parallel": {
      "verhaal": "“En 1,2-dimethylbenzeen met waterstof,” zegt de grijns, “wordt 1,2-dimethylcyclohexaan.”",
      "vraag": "Maak de reactievergelijking kloppend.",
      "links": [
       {
        "f": "C₈H₁₀",
        "a": {
         "C": 8,
         "H": 10
        }
       },
       {
        "f": "H₂",
        "a": {
         "H": 2
        }
       }
      ],
      "rechts": [
       {
        "f": "C₈H₁₆",
        "a": {
         "C": 8,
         "H": 16
        }
       }
      ],
      "hint": "Tel de H-atomen links en rechts. Hoeveel moleculen H₂ zijn er nodig?",
      "type": "vergelijking",
      "zo": "C₈H₁₀ + 3 H₂ ⟶ C₈H₁₆",
      "id": "p7"
     },
     "zo": "Rechts 14 H, links 8 H: er zijn 6 H-atomen nodig, dus <b>3</b> H₂ (een benzeenring heeft 3 dubbele bindingen).<br>C₇H₈ + 3 H₂ ⟶ C₇H₁₄"
    },
    {
     "id": "h8",
     "type": "kies",
     "verhaal": "Op een bordje aan de boom staat: “Hier woont 2-methylpentaan. Gemaakt door waterstof aan een alkeen te koppelen.”",
     "vraag": "Kies álle alkenen die met waterstof 2-methylpentaan geven.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          2
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ]
        ]
       },
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          5,
          0,
          "C",
          null
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          2
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ]
        ]
       },
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          3,
          5,
          1
         ]
        ]
       },
       "goed": true
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          2,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          2,
          5,
          1
         ]
        ]
       },
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          3,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          2
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          3,
          5,
          1
         ]
        ]
       },
       "goed": true
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ],
         [
          2,
          -1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          2
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          1,
          4,
          1
         ],
         [
          2,
          5,
          1
         ]
        ]
       },
       "goed": false
      },
      {
       "label": "G",
       "volledig": {
        "atomen": [
         [
          0,
          0,
          "C",
          null
         ],
         [
          1,
          0,
          "C",
          null
         ],
         [
          2,
          0,
          "C",
          null
         ],
         [
          3,
          0,
          "C",
          null
         ],
         [
          4,
          0,
          "C",
          null
         ],
         [
          1,
          1,
          "C"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ]
        ]
       },
       "goed": true
      }
     ],
     "hint": "Bij additie van waterstof blijft het koolstofskelet hetzelfde. Kijk alleen naar de C-atomen.",
     "omweg": "Q",
     "goed": "“Zie je wel,” zegt de Kat. “Het skelet verandert niet.”",
     "parallel": {
      "verhaal": "Op een tweede bordje: “Hier woont 3-methylpentaan.”",
      "vraag": "Kies álle alkenen die met waterstof 3-methylpentaan geven.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           2,
           5,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           1,
           1,
           "C"
          ],
          [
           1,
           2,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           1,
           4,
           1
          ],
          [
           4,
           5,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           5,
           0,
           "C",
           null
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           2
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           4,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           2
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           2,
           5,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0,
           "C",
           null
          ],
          [
           1,
           0,
           "C",
           null
          ],
          [
           2,
           0,
           "C",
           null
          ],
          [
           3,
           0,
           "C",
           null
          ],
          [
           2,
           1,
           "C"
          ],
          [
           2,
           -1,
           "C"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           2
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           2,
           4,
           1
          ],
          [
           2,
           5,
           1
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Bij additie van waterstof blijft het koolstofskelet hetzelfde. Kijk alleen naar de C-atomen.",
      "type": "kies",
      "optieUitleg": {
       "B": "De methylgroep zit hier aan C-atoom 2. Met waterstof wordt dat 2-methylpentaan.",
       "D": "Dit is hex-2-een. Met waterstof wordt dat hexaan.",
       "F": "Twee methylgroepen: met waterstof wordt dat 2,2-dimethylbutaan."
      },
      "zo": "A, C en E hebben het skelet van 3-methylpentaan. C ziet er anders uit, maar de langste keten loopt door de zijtak: ook dat is het skelet van 3-methylpentaan.",
      "id": "p8"
     },
     "optieUitleg": {
      "B": "Dit is hex-1-een. Met waterstof wordt dat hexaan: een onvertakte keten.",
      "D": "De methylgroep zit hier aan C-atoom 3. Met waterstof wordt dat 3-methylpentaan.",
      "F": "Twee methylgroepen: met waterstof wordt dat 2,3-dimethylbutaan."
     },
     "zo": "Elk alkeen met het skelet van 2-methylpentaan geeft 2-methylpentaan: de dubbele binding mag op elke plek in dat skelet zitten (A, C, E en G)."
    }
   ],
   "omwegen": {
    "R": {
     "personage": "R",
     "verhaal": "De Kolderkat komt even helemaal terug. “Kijk,” zegt hij. “Eerst teken ik alles. Dan laat ik weg wat iedereen allang weet.”",
     "voorbeeld": {
      "tekst": "In de <b>hoekpuntnotatie</b> is elk hoekpunt en elk uiteinde van een lijn een <b>C-atoom</b>. De H-atomen teken je niet: vul elk C-atoom in gedachten aan tot <b>4 bindingen</b>. Zit er een zijtak aan een hoekpunt, dan zit daar <b>één H minder</b>.",
      "structuren": [
       {
        "label": "ethylcyclopropaan · volledig",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           0.5,
           0.866
          ],
          [
           -1,
           0
          ],
          [
           -2,
           0
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           0,
           1
          ],
          [
           0,
           3,
           1
          ],
          [
           3,
           4,
           1
          ]
         ]
        }
       },
       {
        "label": "dezelfde stof · hoekpuntnotatie",
        "skelet": {
         "soort": "ring",
         "n": 3,
         "takken": [
          {
           "bij": 0,
           "lengte": 2
          }
         ]
        }
       }
      ],
      "uitwerking": "Ring-C-atoom met de zijtak: 1 H. De twee andere ring-C-atomen: elk 2 H. De ethylgroep: 2 + 3 = 5 H. Samen 1 + 4 + 5 = <b>10</b> H: C₅H₁₀."
     },
     "aanleiding": "Het ging mis bij het lezen van de hoekpuntnotatie.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Nu jij,” zegt de Kat, en zijn staart begint alweer te vervagen.",
      "skelet": {
       "soort": "ring",
       "n": 3,
       "takken": [
        {
         "bij": 0,
         "lengte": 1
        }
       ]
      },
      "vraag": "Hoeveel H-atomen heeft dit molecuul?",
      "hint": "Ga elk hoekpunt en het uiteinde langs en vul aan tot 4 bindingen.",
      "id": "oR",
      "antw": [
       "8"
      ],
      "fouten": {
       "3": "Vergeet de H-atomen aan de ring niet.",
       "4": "Vergeet de H-atomen aan de ring niet.",
       "9": "Op het ring-C-atoom met de methylgroep zit één H minder.",
       "10": "Tel nog eens per C-atoom: hoeveel bindingen heeft het al?"
      },
      "zo": "Ring: 2 C-atomen met 2 H en 1 C-atoom met 1 H = 5. Methylgroep: 3. Samen <b>8</b> (C₄H₈).",
      "zoH": true
     }
    },
    "B": {
     "personage": "B",
     "verhaal": "De Rups kijkt op van zijn paddenstoel. “Een ring met een cirkel erin,” zegt hij langzaam, “is niet dezelfde als een ring zonder.”",
     "voorbeeld": {
      "tekst": "<b>Benzeen</b> is een zesring met <b>drie afwisselende dubbele bindingen</b>. Vaak teken je een <b>cirkel</b> in plaats van die dubbele bindingen: dat is dezelfde stof. Elk C-atoom van benzeen heeft <b>1 H</b>. In <b>cyclohexaan</b> (geen dubbele bindingen) heeft elk C-atoom <b>2 H</b>. Een ring zonder dubbele binding heeft de formule <b>CₙH₂ₙ</b>: net zoveel H als een alkeen.",
      "structuren": [
       {
        "label": "benzeen · C₆H₆",
        "skelet": {
         "soort": "ring",
         "n": 6,
         "dubbel": [
          0,
          2,
          4
         ]
        }
       },
       {
        "label": "benzeen · C₆H₆",
        "skelet": {
         "soort": "ring",
         "n": 6,
         "cirkel": true
        }
       },
       {
        "label": "cyclohexaan · C₆H₁₂",
        "skelet": {
         "soort": "ring",
         "n": 6
        }
       }
      ],
      "uitwerking": "Benzeen en cyclohexaan hebben allebei 6 C-atomen, maar benzeen heeft 6 H en cyclohexaan 12 H."
     },
     "aanleiding": "Het ging mis bij benzeen of bij het aantal H-atomen van een ring.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Tel maar,” zegt de Rups. “Alleen aan de ring.”",
      "skelet": {
       "soort": "ring",
       "n": 6,
       "cirkel": true,
       "takken": [
        {
         "bij": 0,
         "lengte": 2
        },
        {
         "bij": 3,
         "lengte": 1
        }
       ]
      },
      "vraag": "Hoeveel H-atomen zitten er direct aan de ring?",
      "hint": "Elk C-atoom van een benzeenring heeft 1 H, behalve waar een zijtak zit.",
      "id": "oB",
      "antw": [
       "4"
      ],
      "fouten": {
       "5": "Er zitten twee zijtakken aan de ring.",
       "6": "Op de C-atomen met een zijtak zit geen H.",
       "8": "Elk ring-C-atoom van benzeen heeft hoogstens 1 H.",
       "12": "Alleen de H-atomen direct aan de ring tellen."
      },
      "zo": "6 ring-C-atomen, waarvan 2 met een zijtak: <b>4</b> H-atomen aan de ring.",
      "zoH": true
     }
    },
    "N": {
     "personage": "N",
     "verhaal": "Uit de struiken stapt de Hoedenmaker, met zijn hoed vol cijfertjes. “Rond de ring, rond de ring! Maar wel de kortste kant op!”",
     "voorbeeld": {
      "tekst": "Een ring krijgt <b>cyclo-</b> voor de stamnaam: cyclobutaan, cyclohexaan. Bij benzeen is <b>benzeen</b> de stamnaam. Eén zijtak: <b>geen plaatsnummer</b> nodig. Meer zijtakken: geef er één nummer 1 en tel rond de ring de kant op die de <b>laagste plaatsnummers</b> geeft.",
      "structuren": [
       {
        "label": "methylcyclooctaan",
        "skelet": {
         "soort": "ring",
         "n": 8,
         "takken": [
          {
           "bij": 0,
           "lengte": 1
          }
         ]
        }
       },
       {
        "label": "1,3-dimethylcycloheptaan",
        "skelet": {
         "soort": "ring",
         "n": 7,
         "takken": [
          {
           "bij": 0,
           "lengte": 1
          },
          {
           "bij": 5,
           "lengte": 1
          }
         ]
        }
       }
      ],
      "uitwerking": "Rechts: met de klok mee geteld krijg je 1 en 6. Tegen de klok in kom je al na twee stappen bij de andere methylgroep: <b>1,3-dimethylcycloheptaan</b>."
     },
     "aanleiding": "Het ging mis bij de naam van een ringverbinding.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“Hoe heet deze?” De Hoedenmaker tikt met zijn lepeltje op een tekening.",
      "skelet": {
       "soort": "ring",
       "n": 6,
       "cirkel": true,
       "takken": [
        {
         "bij": 0,
         "lengte": 2
        },
        {
         "bij": 3,
         "lengte": 2
        }
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Welke zijtakken zie je, en hoeveel? Tel rond de ring van de ene naar de andere.",
      "id": "oN",
      "antw": [
       "1,4-diethylbenzeen"
      ],
      "fouten": {
       "1,4-ethylbenzeen": "Twee dezelfde zijtakken: hoe geef je dat aan in de naam?",
       "diethylbenzeen": "Waar zitten de ethylgroepen? Die plaatsnummers horen in de naam.",
       "1,4-diethylcyclohexaan": "Kijk naar de ring: welke stamnaam hoort bij deze ring?",
       "1,4-dimethylbenzeen": "Hoe lang zijn de zijtakken?"
      },
      "zo": "Benzeenring met twee ethylgroepen tegenover elkaar: <b>1,4-diethylbenzeen</b>."
     }
    },
    "Q": {
     "personage": "R",
     "verhaal": "“Waterstof erbij?” De Kat lost op tot alleen zijn grijns. “Dan verdwijnt de dubbele binding, net als ik.”",
     "voorbeeld": {
      "tekst": "Bij <b>additie van waterstof</b> wordt een dubbele binding een enkele binding. Aan beide C-atomen komt een H-atoom. Het koolstofskelet blijft precies hetzelfde. Per dubbele binding reageert één H₂.",
      "uitwerking": "propeen + H₂ ⟶ propaan, oftewel C₃H₆ + H₂ ⟶ C₃H₈."
     },
     "aanleiding": "Additie van waterstof verandert alleen de binding, niet het skelet. De Kat laat het zien.",
     "makkelijk": {
      "id": "oQ",
      "type": "naam",
      "verhaal": "“Probeer maar,” fluistert de grijns. “Pent-2-een met waterstof.”",
      "vraag": "Geef de naam van de stof die ontstaat.",
      "hint": "De dubbele binding verdwijnt, het skelet blijft.",
      "antw": [
       "pentaan"
      ],
      "fouten": {
       "pent-2-een": "Dat is de beginstof. Wat gebeurt er met de dubbele binding?"
      },
      "zo": "De dubbele binding wordt enkel: <b>pentaan</b>."
     }
    }
   },
   "exit": [
    {
     "tekst": "De grijns tekent:",
     "skelet": {
      "soort": "ring",
      "n": 6,
      "takken": [
       {
        "bij": 0,
        "lengte": 1
       },
       {
        "bij": 2,
        "lengte": 1
       }
      ]
     },
     "formule": "",
     "vraag": "Hoeveel H-atomen heeft dit molecuul?",
     "hints": {
      "10": "Vergeet de H-atomen aan de methylgroepen niet.",
      "12": "Vergeet de H-atomen aan de methylgroepen niet.",
      "18": "Op de C-atomen waar een methylgroep aan vastzit, zit één H minder."
     },
     "hint": "Ga elk hoekpunt langs: hoeveel bindingen heeft dit C-atoom al? Vul aan tot 4 met H.",
     "hz": "wl|4|0",
     "antwH": 4143519997
    },
    {
     "tekst": "Daarna tekent de grijns een benzeenring:",
     "skelet": {
      "soort": "ring",
      "n": 6,
      "cirkel": true,
      "takken": [
       {
        "bij": 0,
        "lengte": 2
       }
      ]
     },
     "formule": "",
     "vraag": "Hoeveel H-atomen zitten er direct aan de ring?",
     "hints": {
      "6": "Op het C-atoom met de ethylgroep zit geen H.",
      "10": "Alleen de H-atomen aan de ring tellen, niet die aan de ethylgroep.",
      "11": "Alleen de H-atomen aan de ring tellen, niet die aan de ethylgroep."
     },
     "hint": "Elk C-atoom in benzeen heeft één H — behalve waar een substituent zit.",
     "hz": "wl|4|1",
     "antwH": 3206880642
    },
    {
     "tekst": "Dan dezelfde ring, maar nu met afwisselende dubbele bindingen:",
     "skelet": {
      "soort": "ring",
      "n": 6,
      "dubbel": [
       0,
       2,
       4
      ],
      "takken": [
       {
        "bij": 0,
        "lengte": 1
       },
       {
        "bij": 4,
        "lengte": 1
       }
      ]
     },
     "formule": "",
     "vraag": "Geef de naam van deze stof. Welk plaatsnummer staat er naast de 1?",
     "hints": {
      "2": "Tel de stappen rond de ring van de ene methylgroep naar de andere.",
      "4": "Tel de stappen rond de ring van de ene methylgroep naar de andere.",
      "5": "Je mag rond de ring ook de andere kant op nummeren."
     },
     "hint": "Geef de eerste methylgroep nummer 1 en nummer rond de ring zó dat het tweede plaatsnummer zo laag mogelijk is.",
     "hz": "wl|4|2",
     "antwH": 2165044785
    },
    {
     "tekst": "Tot slot een vijfring:",
     "skelet": {
      "soort": "ring",
      "n": 5,
      "takken": [
       {
        "bij": 0,
        "lengte": 1
       }
      ]
     },
     "formule": "",
     "vraag": "Hoeveel H-atomen zitten er aan het ring-C-atoom waar de methylgroep aan vastzit?",
     "hints": {
      "0": "Tel nog eens: hoeveel bindingen heeft dit C-atoom al? En hoeveel moeten het er zijn?",
      "2": "Dit C-atoom heeft al drie bindingen naar andere C-atomen: twee in de ring en één naar de methylgroep.",
      "3": "Dat is het aantal H aan de methylgroep zelf. De vraag gaat over het ring-C-atoom."
     },
     "hint": "Tel de bindingen van dat ene C-atoom en vul aan tot 4.",
     "hz": "wl|4|3",
     "antwH": 3726478512
    }
   ],
   "ster": [
    {
     "tekst": "De grijns laat nog iets achter: twee benzeenringen die één zijde delen.",
     "skelet": {
      "soort": "naftaleen"
     },
     "formule": "",
     "vraag": "Hoeveel H-atomen heeft dit molecuul?",
     "hint": "Kijk goed naar de twee C-atomen die beide ringen delen: hoeveel bindingen naar C hebben die al?",
     "antw": "8",
     "intro": "In de lucht hangt nog een glinstering waar net de grijns was: een gouden slotje. Het is maar voor heel weinig mensen te openen."
    }
   ],
   "na": {
    "plaat": "wonderland/platen/alice24a.gif",
    "tekst": [
     "“Een kat zonder grijns heb ik wel vaker gezien,” denkt Alice. “Maar een grijns zonder kat…”",
     "De grijns wijst haar de weg naar een poortje in een hoge muur. Daarachter: een tuin vol rozenstruiken.",
     "Bij een struik met witte rozen staan drie tuinmannen — plat als speelkaarten.",
     "En ze schilderen de witte rozen razendsnel rood."
    ]
   },
   "geheimIntro": "In de lucht hangt nog een glinstering waar net de grijns was: een gouden slotje. Het is maar voor heel weinig mensen te openen.",
   "kluisIntro": "Onder de boom staat een schatkist met vier draaischijven. Wie hem opent, krijgt een edelsteen. Werk in je schrift. Als je alle getallen hebt ingevuld, zie je per getal of het klopt."
  },
  {
   "nr": 5,
   "titel": "De tuinmannen van de Koningin",
   "plek": "De tuinmannen van de Koningin",
   "leerdoelOud": "Alkanen met halogeensubstituenten en alkanolen benoemen met de juiste plaatsnummers; ethers herkennen, benoemen (alkoxyalkaan) en tekenen",
   "plaat": "wonderland/platen/alice28a.gif",
   "scenePlaat": "wonderland/platen/alice28a.gif",
   "intro": [
    "Achter een poortje in een hoge muur ligt een tuin vol rozenstruiken. Drie tuinmannen, plat als speelkaarten, schilderen witte rozen razendsnel rood.",
    "“Als de Koningin ziet dat we een witte struik hebben geplant…” fluistert Twee. Overal staan potjes en flesjes — maar de etiketten zijn van de regen uitgelopen."
   ],
   "scene": [
    "Drie tuinmannen, plat als speelkaarten, staan met verfpotten bij een rozenstruik.",
    "“Waarom schilderen jullie die rozen rood?” vraagt Alice. “Nou, ziet u, juffrouw,” fluistert Twee, “dit had een róde rozenstruik moeten zijn. En wij hebben per ongeluk een witte geplant. Als de Koningin dat ontdekt…”",
    "Ze schilderen roos voor roos over. De struik blijft dezelfde struik — alleen hier en daar is iets vervangen.",
    "En toch is het ineens een heel andere struik."
   ],
   "duur": "Ongeveer 25 minuten. Wat je in de les niet af krijgt, maak je thuis af.",
   "boekje": "Structuurformules tekenen oefen je in het boekje: les 5, opgave 2, 4, 5 en 12, en de gouden sleutel.",
   "einde": "De potjes staan op hun plek. Maar onder de rozenstruik wacht nog een schatkist…",
   "personages": {
    "X": {
     "naam": "Tuinman Twee",
     "plaat": "wonderland/platen/alice28a.gif"
    },
    "Y": {
     "naam": "De Hoedenmaker",
     "plaat": "wonderland/platen/alice25a.gif"
    },
    "Z": {
     "naam": "De Rups",
     "plaat": "wonderland/platen/alice15a.gif"
    }
   },
   "hoofdpad": [
    {
     "id": "h1",
     "type": "naam",
     "verhaal": "Bij de rozenstruik staan drie tuinmannen, plat als speelkaarten, met verfpotten. Op het eerste potje staat geen naam meer — alleen een tekening.",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0
       ],
       [
        0,
        -1,
        "Cl"
       ],
       [
        2,
        1,
        "Cl"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        0,
        3,
        1
       ],
       [
        2,
        4,
        1
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Hoeveel Cl-atomen zie je, en aan welke C-atomen zitten ze? Dat hoort allemaal in de naam.",
     "omweg": "X",
     "goed": "“Dank u, juffrouw,” fluistert tuinman Twee. “Nu weten we tenminste wat erin zit.”",
     "parallel": {
      "verhaal": "Op een tweede potje staat ook alleen een tekening.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         3,
         1,
         "I"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         3,
         6,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Nummer de keten vanaf de kant die het dichtst bij het I-atoom zit.",
      "type": "naam",
      "antw": [
       "3-joodhexaan"
      ],
      "fouten": {
       "4-joodhexaan": "Nummer nog eens vanaf de andere kant.",
       "joodhexaan": "Aan welk C-atoom zit het I-atoom? Dat nummer hoort in de naam.",
       "3-jodiumhexaan": "Het voorvoegsel voor I is jood-."
      },
      "zo": "Van rechts genummerd zit het I-atoom aan C-atoom 3: <b>3-joodhexaan</b>.",
      "id": "p1"
     },
     "antw": [
      "1,3-dichloorpropaan"
     ],
     "fouten": {
      "1,3-chloorpropaan": "Twee dezelfde atomen: hoe geef je dat aan in de naam?",
      "dichloorpropaan": "Aan welke C-atomen zitten de Cl-atomen? Die nummers horen in de naam.",
      "1,3-dichloropropaan": "Gebruik de Nederlandse naam: chloor-.",
      "1-3-dichloorpropaan": "Tussen twee getallen staat een komma.",
      "1,3-dichloorbutaan": "Tel de C-atomen in de keten nog eens."
     },
     "zo": "3 C-atomen → <b>propaan</b>. Twee Cl-atomen → <b>dichloor</b>, aan C-atoom 1 en 3: <b>1,3-dichloorpropaan</b>."
    },
    {
     "id": "h2",
     "type": "naam",
     "verhaal": "Tuinman Vijf houdt een potje omhoog. “Hier zitten twee verschillende dingen aan de keten,” zegt hij. “Hoe moet dat in de naam?”",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0
       ],
       [
        3,
        0
       ],
       [
        4,
        0
       ],
       [
        1,
        1
       ],
       [
        2,
        -1,
        "Br"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        1,
        5,
        1
       ],
       [
        2,
        6,
        1
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Nummer zo dat de plaatsnummers zo laag mogelijk zijn. In welke volgorde zet je broom en methyl in de naam?",
     "omweg": "X",
     "goed": "Vijf schrijft de naam op het potje. Zijn kwast trilt een beetje.",
     "parallel": {
      "verhaal": "Tuinman Zeven heeft er ook nog een.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         4,
         -1,
         "Cl"
        ],
        [
         2,
         1
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         4,
         6,
         1
        ],
        [
         2,
         7,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Nummer vanaf beide kanten: welke kant geeft de laagste plaatsnummers? Pas daarna kies je de volgorde in de naam.",
      "type": "naam",
      "antw": [
       "2-chloor-4-methylhexaan"
      ],
      "fouten": {
       "4-methyl-2-chloorhexaan": "Je plaatsnummers kloppen. Kijk nog eens naar de volgorde in de naam.",
       "5-chloor-3-methylhexaan": "De volgorde klopt. Nummer nog eens vanaf de andere kant.",
       "3-methyl-5-chloorhexaan": "Kijk naar het nummeren én naar de volgorde in de naam."
      },
      "zo": "Van rechts: Cl op 2, methyl op 4 (van links 3 en 5: hoger). Chloor vóór methyl: <b>2-chloor-4-methylhexaan</b>.",
      "id": "p2"
     },
     "antw": [
      "3-broom-2-methylpentaan"
     ],
     "fouten": {
      "2-methyl-3-broompentaan": "Je plaatsnummers kloppen. Kijk nog eens naar de volgorde in de naam.",
      "3-broom-4-methylpentaan": "De volgorde klopt. Nummer nog eens vanaf de andere kant.",
      "4-methyl-3-broompentaan": "Kijk naar het nummeren én naar de volgorde in de naam.",
      "3-broom-2-methylbutaan": "Tel de C-atomen in de keten nog eens."
     },
     "zo": "Van links: methyl op 2, Br op 3 (van rechts 3 en 4: hoger). Op alfabet: broom vóór methyl → <b>3-broom-2-methylpentaan</b>."
    },
    {
     "id": "h3",
     "type": "naam",
     "verhaal": "“Deze ruikt naar… alcohol,” zegt Alice, en ze houdt een flesje een eindje van zich af.",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0
       ],
       [
        3,
        0
       ],
       [
        4,
        0
       ],
       [
        3,
        -1,
        "O"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        3,
        5,
        1
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Aan welk C-atoom zit de OH-groep? Nummer zo dat dat nummer zo laag mogelijk is.",
     "omweg": "Y",
     "goed": "“Precies,” zegt Twee. “Die gebruiken we om de kwasten schoon te maken.”",
     "parallel": {
      "verhaal": "Naast het flesje staat er nog een.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         4,
         1,
         "O"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         4,
         7,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Nummer vanaf de kant die het dichtst bij de OH-groep zit.",
      "type": "naam",
      "antw": [
       "heptaan-3-ol"
      ],
      "fouten": {
       "heptaan-5-ol": "Nummer vanaf de kant die het dichtst bij de OH-groep zit.",
       "heptanol": "Aan welk C-atoom zit de OH-groep? Dat nummer hoort in de naam.",
       "3-heptanol": "Het plaatsnummer staat vlak voor -ol: heptaan-…-ol."
      },
      "zo": "Van rechts genummerd zit de OH aan C-atoom 3: <b>heptaan-3-ol</b>.",
      "id": "p3"
     },
     "antw": [
      "pentaan-2-ol"
     ],
     "fouten": {
      "pentaan-4-ol": "Nummer vanaf de kant die het dichtst bij de OH-groep zit.",
      "pentanol": "Aan welk C-atoom zit de OH-groep? Dat nummer hoort in de naam.",
      "pentaanol": "Aan welk C-atoom zit de OH-groep? Dat nummer hoort in de naam.",
      "2-pentanol": "Het plaatsnummer staat vlak voor -ol: pentaan-…-ol.",
      "hexaan-2-ol": "Tel de C-atomen nog eens. Het O-atoom telt niet mee."
     },
     "zo": "5 C-atomen → <b>pentaan</b>. Van rechts genummerd zit de OH aan C-atoom 2: <b>pentaan-2-ol</b>."
    },
    {
     "id": "h4",
     "type": "naam",
     "verhaal": "In de schuur staat een fles met een zoete, bedwelmende geur. “Niet aan ruiken!” roept Zeven. “Daar val je van in slaap!”",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0,
        "O"
       ],
       [
        3,
        0
       ],
       [
        4,
        0
       ],
       [
        5,
        0
       ],
       [
        6,
        0
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        4,
        5,
        1
       ],
       [
        5,
        6,
        1
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Waar zit het O-atoom? Tel aan beide kanten de C-atomen. Welk deel wordt de alkoxy-groep, en welk deel de stam?",
     "omweg": "Z",
     "goed": "Alice zet de fles voorzichtig terug, met de dop er stevig op.",
     "parallel": {
      "verhaal": "Op de plank erboven staat nog een fles met zo'n geur.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0,
         "O"
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Tel de C-atomen aan beide kanten van het O-atoom. Het kleinste deel wordt de alkoxy-groep.",
      "type": "naam",
      "antw": [
       "1-methoxypentaan"
      ],
      "fouten": {
       "methoxypentaan": "Bijna. De methoxygroep kan op meer plekken aan de pentaanketen zitten. Welk plaatsnummer hoort erbij?",
       "pentoxymethaan": "Welk deel aan de kant van de O is het kleinst? Dat wordt de alkoxy-groep.",
       "methylpentylether": "Gebruik de systematische naam: alkoxyalkaan.",
       "1-methoxyhexaan": "Tel de C-atomen aan beide kanten van de O nog eens."
      },
      "zo": "Links van de O: 1 C-atoom → <b>methoxy-</b>. Rechts: 5 → <b>pentaan</b>. De O zit aan C-atoom 1 van de pentaanketen: <b>1-methoxypentaan</b>.",
      "id": "p4"
     },
     "antw": [
      "1-ethoxybutaan"
     ],
     "fouten": {
      "ethoxybutaan": "Bijna. De ethoxygroep kan op meer plekken aan de butaanketen zitten. Welk plaatsnummer hoort erbij?",
      "butoxyethaan": "Welk deel aan de kant van de O is het kleinst? Dat wordt de alkoxy-groep.",
      "ethylbutylether": "Gebruik de systematische naam: alkoxyalkaan.",
      "hexaan-3-ol": "Zit de O tussen een C-atoom en een H-atoom, of tussen twee C-atomen?",
      "1-ethoxypentaan": "Tel de C-atomen aan beide kanten van de O nog eens.",
      "1-methoxybutaan": "Tel de C-atomen aan beide kanten van de O nog eens.",
      "2-ethoxybutaan": "Aan welk C-atoom van de butaanketen zit de O? Nummer vanaf de kant van de O."
     },
     "zo": "Links van de O: 2 C-atomen → <b>ethoxy-</b>. Rechts: 4 C-atomen → <b>butaan</b>. De O zit aan C-atoom 1 van de butaanketen: <b>1-ethoxybutaan</b>. (Aan C-atoom 2 zou ook kunnen, dus het nummer is nodig.)"
    },
    {
     "id": "h5",
     "type": "kies",
     "verhaal": "Op de grond liggen zes etiketten. “De Koningin wil alleen potjes met C₅H₁₂O,” zegt Twee. “Welke etiketten passen daarbij?”",
     "vraag": "Kies álle tekeningen met de molecuulformule C₅H₁₂O.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          0,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          0,
          5,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          0,
          -1,
          "Cl"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          0,
          5,
          1
         ]
        ]
       },
       "omweg": "X",
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0,
          "O"
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": true
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          5,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          1,
          1
         ],
         [
          1,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          1,
          4,
          1
         ],
         [
          1,
          5,
          1
         ]
        ]
       },
       "omweg": "Y",
       "goed": true
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          1,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          1,
          4,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": false
      }
     ],
     "hint": "Tel bij elke tekening de C-, H- en O-atomen.",
     "goed": "“Drie verschillende stoffen,” zegt Twee verbaasd, “en toch dezelfde formule.”",
     "parallel": {
      "verhaal": "“En nu C₆H₁₄O,” zegt Zeven, en hij legt zes nieuwe etiketten neer.",
      "vraag": "Kies álle tekeningen met de molecuulformule C₆H₁₄O.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           1,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           4,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0,
           "O"
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           1,
           1
          ],
          [
           2,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ],
          [
           2,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           0,
           -1,
           "Cl"
          ],
          [
           1,
           1,
           "Cl"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           0,
           6,
           1
          ],
          [
           1,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Tel de C-, H- en O-atomen. Een alkanol en een ether kunnen dezelfde formule hebben.",
      "type": "kies",
      "optieUitleg": {
       "B": "C₅H₁₂O: tel de C-atomen nog eens.",
       "E": "C₆H₁₂Cl₂: hier zitten Cl-atomen in plaats van een O-atoom.",
       "F": "C₆H₁₄: hier zit geen O-atoom in."
      },
      "zo": "Drie tekeningen passen: <b>A</b> (hexaan-2-ol), <b>D</b> (2-methylpentaan-3-ol) en <b>C</b> (1-propoxypropaan).",
      "id": "p5"
     },
     "optieUitleg": {
      "B": "C₅H₁₁Cl: hier zit een Cl-atoom in plaats van een O-atoom.",
      "D": "C₆H₁₄O: tel de C-atomen nog eens.",
      "F": "C₅H₁₂: hier zit geen O-atoom in."
     },
     "zo": "Drie tekeningen passen: <b>A</b> (pentaan-1-ol), <b>E</b> (2-methylbutaan-2-ol) en <b>C</b> (1-methoxybutaan). Alkanolen en ethers met evenveel C-atomen zijn isomeren."
    },
    {
     "id": "h6",
     "type": "indeling",
     "verhaal": "Dan klinken er trompetten. “De Koningin!” Snel moeten alle potjes op de goede plank: één plank voor elke soort.",
     "vraag": "Op welke plank hoort elk potje?",
     "items": [
      "CH₃–O–CH₂–CH₂–CH₂–CH₃",
      "CH₃–CHBr–CH₃",
      "CH₃–CH(OH)–CH₂–CH₂–CH₂–CH₃",
      "CH₃–CH₂–CH₂–O–CH₂–CH₂–CH₃",
      "CH₃–CH₂–CH₂–CH₂–CH₂–O–H",
      "I–CH₂–CH₂–CH₃"
     ],
     "keuzes": [
      "alkanol",
      "ether",
      "halogeenalkaan"
     ],
     "hint": "Zoek bij elk potje het O- of halogeenatoom. Zit de O tussen twee C-atomen, of tussen een C-atoom en een H-atoom?",
     "omweg": "Z",
     "goed": "Net op tijd. De tuinmannen gooien zich plat op hun gezicht.",
     "parallel": {
      "verhaal": "Op het onderste schap staan nog zes potjes zonder plek.",
      "vraag": "Op welke plank hoort elk potje?",
      "items": [
       "CH₃–CH₂–Br",
       "CH₃–CH₂–CH₂–O–CH₂–CH₂–CH₂–CH₃",
       "HO–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–CH₃",
       "CH₂F–CH₂F",
       "CH₃–CH₂–CH₂–CH₂–O–CH₂–CH₂–CH₂–CH₃",
       "CH₃–O–H"
      ],
      "keuzes": [
       "alkanol",
       "ether",
       "halogeenalkaan"
      ],
      "hint": "Waar zit de O: tussen twee C-atomen (ether) of tussen een C-atoom en een H-atoom (alkanol)?",
      "type": "indeling",
      "rijen": [
       "halogeenalkaan",
       "ether",
       "alkanol",
       "halogeenalkaan",
       "ether",
       "alkanol"
      ],
      "rijHints": [
       "Welk atoom is hier in de plaats van een H gekomen?",
       "Zit de O tussen twee C-atomen, of tussen een C-atoom en een H-atoom?",
       "Zit de O tussen twee C-atomen, of tussen een C-atoom en een H-atoom?",
       "Welk atoom is hier in de plaats van een H gekomen?",
       "Zit de O tussen twee C-atomen, of tussen een C-atoom en een H-atoom?",
       "Kijk goed waar de O tussen zit: aan de rechterkant staat een H."
      ],
      "zo": "Halogeenalkaan: rij 1 en 4. Ether: rij 2 en 5 (C–O–C). Alkanol: rij 3 en 6 — ook CH₃–O–H (methanol) is een alkanol.",
      "id": "p6"
     },
     "rijen": [
      "ether",
      "halogeenalkaan",
      "alkanol",
      "ether",
      "alkanol",
      "halogeenalkaan"
     ],
     "rijHints": [
      "Zit de O tussen twee C-atomen, of tussen een C-atoom en een H-atoom?",
      "Welk atoom is hier in de plaats van een H gekomen?",
      "Zit de O tussen twee C-atomen, of tussen een C-atoom en een H-atoom?",
      "Zit de O tussen twee C-atomen, of tussen een C-atoom en een H-atoom?",
      "Kijk goed waar de O tussen zit: aan de rechterkant staat een H.",
      "Welk atoom is hier in de plaats van een H gekomen?"
     ],
     "zo": "Ether: C–O–C (rij 1 en 4). Alkanol: C–O–H (rij 3 en 5; in rij 3 staat de OH tussen haakjes). Halogeenalkaan: Br of I in plaats van een H (rij 2 en 6)."
    },
    {
     "id": "h7",
     "type": "indeling",
     "verhaal": "De tuinmannen hebben hun verfpotten verwisseld. Op elk potje staat een reactie.",
     "vraag": "Wat voor reactie staat er op elk potje?",
     "items": [
      "C₃H₆ + Cl₂ ⟶ C₃H₆Cl₂",
      "C₄H₁₀ + Cl₂ ⟶ C₄H₉Cl + HCl",
      "C₂H₄ + H₂O ⟶ C₂H₆O",
      "C₅H₁₂ + Br₂ ⟶ C₅H₁₁Br + HBr",
      "C₂H₆O + 3 O₂ ⟶ 2 CO₂ + 3 H₂O",
      "C₆H₁₂ + Br₂ ⟶ C₆H₁₂Br₂"
     ],
     "keuzes": [
      "additie",
      "substitutie",
      "verbranding"
     ],
     "hint": "Ontstaat er één stof (additie), twee stoffen waarvan één HCl of HBr (substitutie), of CO₂ en H₂O (verbranding)?",
     "omweg": "Q",
     "goed": "De tuinmannen zetten de potjes opgelucht op de goede plank.",
     "parallel": {
      "verhaal": "Nog een rij potjes.",
      "vraag": "Wat voor reactie staat er op elk potje?",
      "items": [
       "C₂H₆ + Br₂ ⟶ C₂H₅Br + HBr",
       "C₄H₈ + H₂O ⟶ C₄H₁₀O",
       "C₃H₈ + 5 O₂ ⟶ 3 CO₂ + 4 H₂O",
       "C₅H₁₀ + Cl₂ ⟶ C₅H₁₀Cl₂",
       "CH₄ + Cl₂ ⟶ CH₃Cl + HCl",
       "C₃H₆ + H₂ ⟶ C₃H₈"
      ],
      "keuzes": [
       "additie",
       "substitutie",
       "verbranding"
      ],
      "hint": "Ontstaat er één stof (additie), twee stoffen waarvan één HCl of HBr (substitutie), of CO₂ en H₂O (verbranding)?",
      "type": "indeling",
      "rijen": [
       "substitutie",
       "additie",
       "verbranding",
       "additie",
       "substitutie",
       "additie"
      ],
      "rijHints": [
       "Er ontstaat ook HBr: een H-atoom is vervangen.",
       "Ontstaat er één stof of twee?",
       "Welke producten ontstaan er?",
       "Ontstaat er één stof of twee?",
       "Er ontstaat ook HCl: een H-atoom is vervangen.",
       "Ontstaat er één stof of twee?"
      ],
      "id": "p7"
     },
     "rijen": [
      "additie",
      "substitutie",
      "additie",
      "substitutie",
      "verbranding",
      "additie"
     ],
     "rijHints": [
      "Ontstaat er één stof of twee?",
      "Er ontstaat ook HCl: een H-atoom is vervangen.",
      "Ontstaat er één stof of twee?",
      "Er ontstaat ook HBr: een H-atoom is vervangen.",
      "Welke producten ontstaan er?",
      "Ontstaat er één stof of twee?"
     ]
    },
    {
     "id": "h8",
     "type": "naam",
     "verhaal": "Een tuinman giet broomwater over een emmer met pent-2-een. De oranje kleur verdwijnt meteen.",
     "vraag": "Geef de naam van de stof die ontstaat.",
     "hint": "Op welke twee C-atomen zat de dubbele binding? Daar komen de Br-atomen.",
     "omweg": "Q",
     "goed": "“Weer een witte roos minder,” zucht de tuinman tevreden.",
     "parallel": {
      "verhaal": "Een tweede emmer bevat but-1-een. Ook daar verdwijnt de kleur van het broomwater.",
      "vraag": "Geef de naam van de stof die ontstaat.",
      "hint": "Op welke twee C-atomen zat de dubbele binding? Daar komen de Br-atomen.",
      "type": "naam",
      "antw": [
       "1,2-dibroombutaan"
      ],
      "fouten": {
       "1,2-broombutaan": "Er zitten twee Br-atomen in het molecuul. Hoe geef je dat aan?",
       "3,4-dibroombutaan": "Nummer vanaf de kant die de laagste plaatsnummers geeft."
      },
      "zo": "De dubbele binding zat tussen C-atoom 1 en 2: <b>1,2-dibroombutaan</b>.",
      "id": "p8"
     },
     "antw": [
      "2,3-dibroompentaan"
     ],
     "fouten": {
      "2,3-broompentaan": "Er zitten twee Br-atomen in het molecuul. Hoe geef je dat aan?",
      "3,4-dibroompentaan": "Nummer vanaf de kant die de laagste plaatsnummers geeft.",
      "1,2-dibroompentaan": "De dubbele binding zat tussen C-atoom 2 en 3.",
      "dibroompentaan": "Er bestaan meer dibroompentanen. Waar zitten de Br-atomen?"
     },
     "zo": "De dubbele binding zat tussen C-atoom 2 en 3. Daar komen de twee Br-atomen: <b>2,3-dibroompentaan</b>."
    }
   ],
   "omwegen": {
    "X": {
     "personage": "X",
     "verhaal": "Tuinman Twee legt zijn kwast neer. “Een H vervangen door Cl, Br of I is net als een roos overschilderen,” zegt hij. “Het blijft dezelfde struik, maar je moet wel zeggen wát je hebt overgeschilderd.”",
     "voorbeeld": {
      "tekst": "Een H-atoom kan vervangen zijn door een <b>halogeenatoom</b>: <b>fluor-</b>, <b>chloor-</b>, <b>broom-</b> of <b>jood-</b>. Dat komt met een plaatsnummer vóór de stamnaam, zo nodig met <b>di-</b> of <b>tri-</b>. Halogenen en alkylgroepen samen zet je op <b>alfabet</b>; de plaatsnummers kies je zo laag mogelijk.",
      "structuren": [
       {
        "label": "3-chloor-2-methylhexaan",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           1,
           1
          ],
          [
           2,
           -1,
           "Cl"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           1
          ],
          [
           2,
           7,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Langste keten: 6 → hexaan. Van links: methyl op 2, Cl op 3. Van rechts zou het 4 en 5 zijn: hoger. Op alfabet: chloor vóór methyl → <b>3-chloor-2-methylhexaan</b>. Let op: de volgorde in de naam is níet de volgorde van de nummers."
     },
     "aanleiding": "Het ging mis bij de halogenen in de naam.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“Nu jij,” zegt Twee, en hij doopt zijn kwast in de verf.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         0,
         -1,
         "I"
        ],
        [
         1,
         1,
         "I"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         0,
         3,
         1
        ],
        [
         1,
         4,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Hoeveel I-atomen zie je? Welk voorvoegsel hoort daarbij?",
      "id": "oX",
      "antw": [
       "1,2-dijoodpropaan"
      ],
      "fouten": {
       "1,2-joodpropaan": "Twee dezelfde atomen: hoe geef je dat aan in de naam?",
       "dijoodpropaan": "Aan welke C-atomen zitten de I-atomen? Die nummers horen in de naam.",
       "2,3-dijoodpropaan": "Nummer vanaf de andere kant."
      },
      "zo": "Twee I-atomen → <b>dijood</b>, aan C-atoom 1 en 2: <b>1,2-dijoodpropaan</b>."
     }
    },
    "Y": {
     "personage": "Y",
     "verhaal": "“Een OH!” roept de Hoedenmaker, die over de heg kijkt. “Die krijgt altijd voorrang bij het nummeren. Altijd!”",
     "voorbeeld": {
      "tekst": "Een <b>hydroxylgroep</b> is een –OH-groep. Een alkaan met een OH-groep heet een <b>alkanol</b>: de naam eindigt op <b>-ol</b>, met het plaatsnummer van de OH ervoor. Nummer zo dat de OH-groep een <b>zo laag mogelijk</b> nummer krijgt.",
      "structuren": [
       {
        "label": "octaan-3-ol",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           5,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           5,
           8,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Van links genummerd zit de OH aan C-atoom 6, van rechts aan C-atoom 3. Het laagste nummer wint: <b>octaan-3-ol</b>."
     },
     "aanleiding": "Het ging mis bij het plaatsnummer van de OH-groep.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“En deze?” De Hoedenmaker zwaait met een theelepeltje.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         4,
         -1,
         "O"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Begin met nummeren aan de kant van de OH-groep.",
      "id": "oY",
      "antw": [
       "pentaan-1-ol"
      ],
      "fouten": {
       "pentaan-5-ol": "Begin met nummeren aan de kant van de OH-groep.",
       "pentanol": "Aan welk C-atoom zit de OH-groep? Dat nummer hoort in de naam."
      },
      "zo": "Van rechts genummerd zit de OH aan C-atoom 1: <b>pentaan-1-ol</b>."
     }
    },
    "Z": {
     "personage": "Z",
     "verhaal": "De Rups kronkelt naar de rand van zijn paddenstoel. “Een O-atoom,” zegt hij langzaam, “kan aan het eind zitten… of ertussen.”",
     "voorbeeld": {
      "tekst": "Zit het O-atoom tussen een C-atoom en een H-atoom (–O–H), dan is het een <b>alkanol</b>. Zit het O-atoom <b>tussen twee C-atomen</b> (C–O–C), dan is het een <b>ether</b>. Een ether heet <b>alkoxyalkaan</b>: het <b>kleinste</b> deel wordt alkoxy- (methoxy-, ethoxy-, propoxy-), het grootste deel geeft de stamnaam. Kan de alkoxygroep op meer plekken aan de stam zitten, dan zet je er net als bij een alkanol een <b>plaatsnummer</b> voor. Een alkanol en een ether met evenveel C-atomen zijn isomeren.",
      "structuren": [
       {
        "label": "1-ethoxypentaan",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0,
           "O"
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Links van de O: 2 C-atomen → <b>ethoxy-</b>. Rechts: 5 C-atomen → <b>pentaan</b>. De ethoxygroep zit aan C-atoom 1 van de pentaanketen (aan C-atoom 2 zou ook kunnen): <b>1-ethoxypentaan</b>, C₇H₁₆O."
     },
     "aanleiding": "Het ging mis bij het herkennen of benoemen van een ether of alkanol.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“Nu jij,” zegt de Rups, en hij blaast een kringetje.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0,
         "O"
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         7,
         0
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Tel de C-atomen aan beide kanten van het O-atoom.",
      "id": "oZ",
      "antw": [
       "1-methoxyhexaan"
      ],
      "fouten": {
       "methoxyhexaan": "Bijna. De methoxygroep kan op meer plekken aan de hexaanketen zitten. Welk plaatsnummer hoort erbij?",
       "hexoxymethaan": "Welk deel is het kleinst? Dat wordt de alkoxy-groep.",
       "1-methoxyheptaan": "Tel de C-atomen aan beide kanten van de O nog eens.",
       "heptaan-1-ol": "Zit de O tussen een C-atoom en een H-atoom, of tussen twee C-atomen?"
      },
      "zo": "1 C-atoom → <b>methoxy-</b>, 6 C-atomen → <b>hexaan</b>, O aan C-atoom 1: <b>1-methoxyhexaan</b>."
     }
    },
    "Q": {
     "personage": "X",
     "verhaal": "Tuinman Twee houdt een emmer omhoog. “Komt er iets bij, of wordt er iets vervangen? Dat is de hele vraag!”",
     "voorbeeld": {
      "tekst": "<b>Additie</b>: een molecuul koppelt aan een dubbele binding. Er ontstaat één stof. <b>Substitutie</b>: een H-atoom wordt vervangen door Cl of Br. Er ontstaan twee stoffen, waarvan één HCl of HBr.",
      "uitwerking": "Additie: etheen + Br₂ ⟶ 1,2-dibroomethaan (C₂H₄ + Br₂ ⟶ C₂H₄Br₂).<br>Substitutie: methaan + Br₂ ⟶ broommethaan + HBr (CH₄ + Br₂ ⟶ CH₃Br + HBr)."
     },
     "aanleiding": "Additie of substitutie: kijk wat er ontstaat. Tuinman Twee laat het verschil zien.",
     "makkelijk": {
      "id": "oQ",
      "type": "naam",
      "verhaal": "“Probeer jij het,” zegt Twee. “Propeen en broom.”",
      "vraag": "Geef de naam van de stof die ontstaat.",
      "hint": "De Br-atomen komen op de twee C-atomen van de dubbele binding.",
      "antw": [
       "1,2-dibroompropaan"
      ],
      "fouten": {
       "1,2-broompropaan": "Er zitten twee Br-atomen in het molecuul. Hoe geef je dat aan?",
       "2,3-dibroompropaan": "Nummer vanaf de kant die de laagste plaatsnummers geeft."
      },
      "zo": "<b>1,2-dibroompropaan</b>"
     }
    }
   },
   "exit": [
    {
     "tekst": "Tuinman Twee schildert in pentaan twee H-atomen over met Br — allebei aan het vierde C-atoom van links.",
     "formule": "",
     "vraag": "Geef de naam. Welk plaatsnummer staat er (twee keer) in de naam?",
     "hints": {
      "1": "Beide broomatomen zitten aan hetzelfde C-atoom. Tel nog eens vanaf het dichtstbijzijnde uiteinde.",
      "3": "Tel nog eens vanaf het dichtstbijzijnde uiteinde.",
      "4": "Je mag de keten ook vanaf de andere kant nummeren."
     },
     "hint": "Nummer de keten zo dat de plaatsnummers zo laag mogelijk zijn.",
     "hz": "wl|5|0",
     "antwH": 59380947
    },
    {
     "tekst": "Tuinman Vijf heeft dit molecuul getekend (zonder H-atomen aan de C-atomen):",
     "structuur": {
      "atomen": [
       "C",
       "C",
       "C",
       "C",
       "C",
       "C"
      ],
      "bindingen": [
       1,
       1,
       1,
       1,
       1
      ],
      "takken": [
       {
        "bij": 3,
        "n": 1,
        "r": -1,
        "label": "OH"
       }
      ]
     },
     "formule": "",
     "vraag": "Geef de naam. Welk plaatsnummer staat in de naam?",
     "hints": {
      "2": "Tel nog eens: aan welk C-atoom zit de OH, gerekend vanaf het dichtstbijzijnde uiteinde?",
      "4": "Nummer vanaf de kant die het dichtst bij de OH-groep zit."
     },
     "hint": "De OH-groep krijgt een zo laag mogelijk plaatsnummer.",
     "hz": "wl|5|1",
     "antwH": 369564323
    },
    {
     "tekst": "Tuinman Zeven heeft een potje met formule:",
     "formule": "C₃H₈O",
     "vraag": "Hoeveel isomeren met deze formule bestaan er?",
     "hints": {
      "2": "Vergeet de ethers niet: de O kan ook tussen twee C-atomen zitten.",
      "4": "Controleer met de naam of je dubbelen hebt.",
      "5": "Controleer met de naam of je dubbelen hebt."
     },
     "hint": "Teken eerst alle alkanolen (waar kan de OH zitten?), daarna alle ethers (waar kan de O in de keten zitten?).",
     "hz": "wl|5|2",
     "antwH": 2843957382
    },
    {
     "tekst": "Op een rozenpot staat:",
     "formule": "2-broom-2-methylbutaan",
     "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
     "hints": {
      "9": "Vergeet de H-atomen aan de methylgroep niet.",
      "10": "Tel per C-atoom: het C-atoom met de Br én de methylgroep heeft geen H meer.",
      "12": "Het Br-atoom neemt de plaats in van een H."
     },
     "hint": "Teken de keten van 4 C-atomen, zet de methylgroep en de Br op het tweede C-atoom en vul elk C-atoom aan tot 4 bindingen.",
     "hz": "wl|5|3",
     "antwH": 2076017982
    }
   ],
   "ster": [
    {
     "tekst": "Achter de rozenstruik staat nog één potje:",
     "formule": "C₄H₁₀O",
     "vraag": "Hoeveel isomeren met deze formule bestaan er? Tel alkanolen én ethers.",
     "hint": "Werk systematisch: eerst alle ketens van 4 en van 3 + methyl met een OH erop, daarna alle plekken waar een O tussen twee C-atomen kan zitten.",
     "antw": "7",
     "intro": "Tussen de rode rozen hangt één witte roos. Er zit een gouden slotje aan. Het is maar voor heel weinig mensen te openen."
    }
   ],
   "na": {
    "plaat": "wonderland/platen/alice29a.gif",
    "tekst": [
     "Trompetten! De tuinmannen gooien zich plat op hun gezicht. Daar komt de Koningin van Harten, met haar hele hofhouding van speelkaarten.",
     "Ze kijkt naar de rozen. Naar de verfpotten. Naar de tuinmannen.",
     "“OFF WITH THEIR HEADS!”",
     "Alice verstopt de drie snel in een grote bloempot en glipt weg door de heg. Daar ruikt ze iets: thee. En ze hoort gelach, en het rinkelen van kopjes."
    ]
   },
   "geheimIntro": "Tussen de rode rozen hangt één witte roos. Er zit een gouden slotje aan. Het is maar voor heel weinig mensen te openen.",
   "kluisIntro": "Onder de rozenstruik staat een schatkist met vier draaischijven. Wie hem opent, krijgt een edelsteen. Werk in je schrift. Als je alle getallen hebt ingevuld, zie je per getal of het klopt."
  },
  {
   "nr": 6,
   "titel": "Het theekransje",
   "plek": "Het theekransje",
   "leerdoelOud": "De carbonylgroep herkennen; aldehyde (C=O aan het uiteinde) en keton (C=O midden in de keten) onderscheiden, benoemen en tekenen",
   "plaat": "wonderland/platen/alice25a.gif",
   "scenePlaat": "wonderland/platen/alice25a.gif",
   "intro": [
    "Achter het deurtje van de Kolderkat staat een lange tafel onder een boom, gedekt voor heel veel gasten. Maar er zitten er maar drie: de Hoedenmaker, de Maartse Haas en een slapende Slaapmuis.",
    "Het is altijd zes uur, dus het is altijd theetijd. En steeds als hun kopjes vuil zijn, schuiven ze een plaats op."
   ],
   "scene": [
    "Onder een boom staat een lange tafel, gedekt voor heel veel mensen. Maar er zitten er maar drie, dicht op elkaar: de Hoedenmaker, de Maartse Haas en een slapende Slaapmuis.",
    "“Geen plaats! Geen plaats!” roepen ze als ze Alice zien. “Er is plaats genoeg,” zegt Alice, en ze gaat zitten.",
    "“Het is altijd zes uur,” legt de Hoedenmaker uit. “Altijd theetijd. We hebben nooit tijd om af te wassen. Dus schuiven we gewoon steeds één plaats op.”",
    "Dan buigt hij zich naar haar toe. “Waarom lijkt een raaf op een schrijfbureau?”"
   ],
   "duur": "Ongeveer 25 minuten. Wat je in de les niet af krijgt, maak je thuis af.",
   "boekje": "Structuurformules tekenen oefen je in het boekje: les 6, opgave 3, 6, 11 en 12, en de gouden sleutel.",
   "einde": "Alice loopt door het deurtje in de boom. Maar onder de theetafel wacht nog een schatkist…",
   "personages": {
    "K": {
     "naam": "De Maartse Haas",
     "plaat": "wonderland/platen/alice25a.gif"
    },
    "N": {
     "naam": "De Hoedenmaker",
     "plaat": "wonderland/platen/alice25a.gif"
    },
    "T": {
     "naam": "De Rups",
     "plaat": "wonderland/platen/alice15a.gif"
    },
    "O": {
     "naam": "De Slaapmuis",
     "plaat": "wonderland/platen/alice27a.gif"
    }
   },
   "hoofdpad": [
    {
     "id": "h1",
     "type": "kies",
     "verhaal": "Onder een boom staat een lange tafel, gedekt voor heel veel gasten. Aan één hoekje zitten de Hoedenmaker, de Maartse Haas en een slapende Slaapmuis. “Geen plaats! Geen plaats!” roepen ze. Op tafel staan zes theepotten met een tekening erop.",
     "vraag": "Kies álle theepotten met een aldehyde.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          7,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          2
         ]
        ]
       },
       "omweg": "K",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          1,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          1,
          8,
          2
         ]
        ]
       },
       "omweg": "K",
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          6,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": false
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          1,
          1
         ],
         [
          2,
          -1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          0,
          5,
          2
         ],
         [
          1,
          6,
          1
         ],
         [
          2,
          7,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": true
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          8,
          0
         ],
         [
          3,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ],
         [
          3,
          9,
          2
         ]
        ]
       },
       "omweg": "K",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          3,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          0,
          6,
          2
         ],
         [
          3,
          7,
          1
         ]
        ]
       },
       "omweg": "K",
       "goed": true
      }
     ],
     "hint": "Zoek bij elke tekening de C=O. Zit die aan het uiteinde of midden in de keten? En is het wel een C=O?",
     "goed": "“Ga zitten,” zegt de Maartse Haas, al is er helemaal geen stoel vrij.",
     "parallel": {
      "verhaal": "“Andere kopjes!” roept de Hoedenmaker, en iedereen schuift een plaats op. Op de nieuwe kopjes staan weer tekeningen.",
      "vraag": "Kies álle kopjes met een keton.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           2,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           2,
           9,
           2
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           8,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           2
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           1,
           -1,
           "O"
          ],
          [
           2,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           2
          ],
          [
           2,
           7,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           1,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           1,
           8,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           0,
           -1,
           "O"
          ],
          [
           1,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           0,
           6,
           2
          ],
          [
           1,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           3,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           3,
           8,
           2
          ]
         ]
        },
        "goed": true
       }
      ],
      "hint": "Een keton heeft de C=O midden in de keten, niet aan het uiteinde.",
      "type": "kies",
      "optieUitleg": {
       "B": "De C=O zit hier aan het uiteinde: een aldehyde.",
       "D": "Hier zit een –OH, geen C=O: een alkanol.",
       "E": "De C=O zit hier aan het uiteinde: een aldehyde."
      },
      "zo": "Drie ketonen: <b>A</b>, <b>C</b> en <b>F</b>, met de C=O steeds midden in de keten.",
      "id": "p1"
     },
     "optieUitleg": {
      "B": "De C=O zit hier midden in de keten: een keton.",
      "C": "Hier zit een –OH aan het uiteinde, geen C=O: een alkanol.",
      "E": "De C=O zit hier midden in de keten: een keton."
     },
     "zo": "Drie aldehyden: <b>A</b>, <b>D</b> en <b>F</b>. Steeds zit de C=O aan het uiteinde van de keten (bij F links). B en E zijn ketonen, C is een alkanol."
    },
    {
     "id": "h2",
     "type": "naam",
     "verhaal": "“Wil je wat wijn?” vraagt de Maartse Haas. Alice ziet alleen thee. Op de theepot voor haar staat een tekening, maar geen naam.",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0
       ],
       [
        3,
        0
       ],
       [
        4,
        0
       ],
       [
        0,
        -1,
        "O"
       ],
       [
        3,
        1
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        0,
        5,
        2
       ],
       [
        3,
        6,
        1
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Welk C-atoom krijgt bij een aldehyde altijd nummer 1? Tel vanaf daar.",
     "omweg": "N",
     "goed": "“Er is helemaal geen wijn,” zegt de Maartse Haas tevreden.",
     "parallel": {
      "verhaal": "Op de suikerpot staat ook een tekening.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         5,
         -1,
         "O"
        ],
        [
         3,
         1
        ],
        [
         3,
         2
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         2
        ],
        [
         3,
         7,
         1
        ],
        [
         7,
         8,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Zoek de langste keten met het C-atoom van de C=O erin, en geef dat C-atoom nummer 1.",
      "type": "naam",
      "antw": [
       "3-ethylhexanal",
       "3-ethylhexaan-1-al",
       "3-ethylhexan-1-al"
      ],
      "goedMaar": {
       "3-ethylhexaan-1-al": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een aldehyde zit de C=O altijd aan C-atoom 1, dus zonder plaatsnummer. De juiste naam is <b>3-ethylhexanal</b>.",
       "3-ethylhexan-1-al": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een aldehyde zit de C=O altijd aan C-atoom 1, dus zonder plaatsnummer. De juiste naam is <b>3-ethylhexanal</b>."
      },
      "fouten": {
       "4-ethylhexanal": "Bij een aldehyde krijgt het C-atoom van de C=O altijd nummer 1. Tel vanaf daar.",
       "3-ethylheptanal": "Tel de C-atomen in de keten nog eens.",
       "3-ethylhexaan-6-al": "Het C-atoom van de C=O is C-atoom 1."
      },
      "zo": "Van rechts: het C-atoom van de C=O is 1, de ethylgroep zit op 3: <b>3-ethylhexanal</b>.",
      "id": "p2"
     },
     "antw": [
      "4-methylpentanal",
      "4-methylpentaan-1-al",
      "4-methylpentan-1-al"
     ],
     "goedMaar": {
      "4-methylpentaan-1-al": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een aldehyde zit de C=O altijd aan C-atoom 1, dus zonder plaatsnummer. De juiste naam is <b>4-methylpentanal</b>.",
      "4-methylpentan-1-al": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een aldehyde zit de C=O altijd aan C-atoom 1, dus zonder plaatsnummer. De juiste naam is <b>4-methylpentanal</b>."
     },
     "fouten": {
      "2-methylpentanal": "Bij een aldehyde krijgt het C-atoom van de C=O altijd nummer 1. Tel vanaf daar.",
      "4-methylpentaan-2-on": "Zit de C=O aan het uiteinde of midden in de keten?",
      "4-methylhexanal": "Tel de C-atomen in de keten nog eens, inclusief het C-atoom van de C=O.",
      "4-methylbutanal": "Tel de C-atomen in de keten nog eens, inclusief het C-atoom van de C=O.",
      "methylpentanal": "Op welk C-atoom zit de methylgroep? Dat nummer hoort in de naam."
     },
     "zo": "Het C-atoom van de C=O is C-atoom 1. De keten is 5 lang → <b>pentanal</b>. De methylgroep zit op 4: <b>4-methylpentanal</b>."
    },
    {
     "id": "h3",
     "type": "naam",
     "verhaal": "“Waarom lijkt een raaf op een schrijftafel?” vraagt de Hoedenmaker. Alice weet het niet. “Ik ook niet,” zegt hij. “Maar hoe heet déze?”",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0
       ],
       [
        3,
        0
       ],
       [
        4,
        0
       ],
       [
        5,
        0
       ],
       [
        6,
        0
       ],
       [
        7,
        0
       ],
       [
        5,
        -1,
        "O"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        4,
        5,
        1
       ],
       [
        5,
        6,
        1
       ],
       [
        6,
        7,
        1
       ],
       [
        5,
        8,
        2
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Waar zit de C=O? Nummer zo dat dat C-atoom een zo laag mogelijk nummer krijgt.",
     "omweg": "N",
     "goed": "“Goed zo,” zegt de Hoedenmaker. “Een raadsel zonder antwoord is ook een raadsel.”",
     "parallel": {
      "verhaal": "De Hoedenmaker schuift zijn kopje naar Alice. Er staat een tekening op.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         7,
         0
        ],
        [
         8,
         0
        ],
        [
         7,
         -1,
         "O"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         7,
         8,
         1
        ],
        [
         7,
         9,
         2
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Nummer vanaf de kant die het dichtst bij de C=O zit.",
      "type": "naam",
      "antw": [
       "nonaan-2-on"
      ],
      "fouten": {
       "nonaan-8-on": "Nummer vanaf de kant die het dichtst bij de C=O zit.",
       "nonanon": "Waar zit de C=O? Dat nummer hoort in de naam.",
       "2-nonanon": "Het plaatsnummer staat vlak voor -on: nonaan-…-on."
      },
      "zo": "Van rechts genummerd zit de C=O op 2: <b>nonaan-2-on</b>.",
      "id": "p3"
     },
     "antw": [
      "octaan-3-on"
     ],
     "fouten": {
      "octaan-6-on": "Nummer vanaf de kant die het dichtst bij de C=O zit.",
      "octanon": "Waar zit de C=O? Dat nummer hoort in de naam.",
      "octaan-3-al": "De C=O zit midden in de keten: is het dan een aldehyde?",
      "3-octanon": "Het plaatsnummer staat vlak voor -on: octaan-…-on.",
      "octaan-3-ol": "Een C=O is geen –OH: welke uitgang hoort bij een keton?"
     },
     "zo": "8 C-atomen, C=O midden in de keten → keton. Van rechts genummerd zit de C=O op 3: <b>octaan-3-on</b>."
    },
    {
     "id": "h4",
     "type": "kies",
     "verhaal": "“Schuif op!” roept de Hoedenmaker weer. “Zelfde gasten, andere plaatsen.” Hij legt een kaartje neer: octaan-2-on. “Wie hoort er bij mijn familie?”",
     "vraag": "Kies álle isomeren van octaan-2-on.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          1,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          0,
          7,
          2
         ],
         [
          1,
          8,
          1
         ]
        ]
       },
       "omweg": "T",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          1,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          1,
          8,
          1
         ]
        ]
       },
       "omweg": "T",
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          6,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          6,
          8,
          2
         ]
        ]
       },
       "omweg": "T",
       "goed": false
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          3,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          3,
          8,
          2
         ]
        ]
       },
       "omweg": "T",
       "goed": true
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          2,
          -1,
          "O"
         ],
         [
          4,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          2,
          7,
          2
         ],
         [
          4,
          8,
          1
         ]
        ]
       },
       "omweg": "T",
       "goed": true
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ]
        ]
       },
       "omweg": "T",
       "goed": false
      }
     ],
     "hint": "Bepaal bij elke tekening de molecuulformule en vergelijk met octaan-2-on. Is het wel een ándere stof?",
     "goed": "“Dezelfde stukjes, een andere plaats aan tafel,” zegt de Hoedenmaker. “Zo hoort het.”",
     "parallel": {
      "verhaal": "Een nieuw kaartje: nonanal.",
      "vraag": "Kies álle isomeren van nonanal.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           1,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           1,
           9,
           2
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           0,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           0,
           9,
           2
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           0,
           -1,
           "O"
          ],
          [
           1,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           0,
           8,
           2
          ],
          [
           1,
           9,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           8,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           4,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           4,
           9,
           2
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           7,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           2
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Een isomeer heeft dezelfde molecuulformule, maar is een andere stof.",
      "type": "kies",
      "optieUitleg": {
       "B": "Dit is nonanal zelf, gespiegeld: dezelfde stof, dus geen isomeer.",
       "D": "C₉H₂₀O: een alkanol heeft 2 H meer.",
       "F": "C₈H₁₆O: één C-atoom minder."
      },
      "zo": "Drie isomeren (C₉H₁₈O): <b>A</b> (nonaan-2-on), <b>C</b> (2-methyloctanal) en <b>E</b> (nonaan-5-on).",
      "id": "p4"
     },
     "optieUitleg": {
      "B": "C₈H₁₈O: een alkanol heeft 2 H meer dan een keton.",
      "C": "Dit is octaan-2-on zelf, gespiegeld: dezelfde stof, dus geen isomeer.",
      "F": "C₈H₁₆: hier zit geen O-atoom in."
     },
     "zo": "Drie isomeren (C₈H₁₆O): <b>A</b> (2-methylheptanal), <b>D</b> (octaan-4-on) en <b>E</b> (5-methylheptaan-3-on)."
    },
    {
     "id": "h5",
     "type": "getal",
     "verhaal": "De Slaapmuis wordt even wakker. “Ik heb een theepot gedroomd,” mompelt hij, “met dit erop.” En hij valt weer in slaap.",
     "formule": "2,2-dimethylpentanal",
     "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
     "hint": "Teken eerst de keten met de C=O aan C-atoom 1. Zet de methylgroepen erop en vul elk C-atoom aan tot 4 bindingen.",
     "omweg": "T",
     "goed": "De Slaapmuis snurkt tevreden.",
     "parallel": {
      "verhaal": "De Slaapmuis mompelt nog iets.",
      "formule": "3,3-dimethylhexanal",
      "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
      "hint": "Teken de keten van 6 C-atomen met de C=O aan C-atoom 1, en zet beide methylgroepen op C-atoom 3.",
      "type": "getal",
      "antw": [
       "16"
      ],
      "fouten": {
       "14": "Tel de H-atomen aan de methylgroepen nog eens.",
       "17": "Het C-atoom van de C=O heeft maar één H.",
       "18": "De C=O kost twee H: het C-atoom van de C=O heeft er maar één."
      },
      "zo": "C₈H₁₆O: 1 (CHO) + 2 + 0 + 6 (methylgroepen) + 2 + 2 + 3 = <b>16</b>.",
      "id": "p5"
     },
     "antw": [
      "14"
     ],
     "fouten": {
      "12": "Het C-atoom van de C=O heeft nog één H.",
      "13": "Tel de H-atomen aan de methylgroepen nog eens.",
      "15": "Het C-atoom van de C=O heeft maar één H.",
      "16": "De C=O kost twee H: het C-atoom van de C=O heeft er maar één."
     },
     "zo": "C₇H₁₄O: CHO (1 H) – C(CH₃)₂ (0 H aan C2, 2 × 3 H aan de methylgroepen) – CH₂ – CH₂ – CH₃. 1 + 6 + 2 + 2 + 3 = <b>14</b>."
    },
    {
     "id": "h6",
     "type": "getal",
     "verhaal": "Dan stoppen ze de Slaapmuis in de theepot. “Laatste raadsel,” zegt de Maartse Haas. “Zeven koolstofatomen, één zuurstofatoom, een C=O — en geen vertakkingen.”",
     "formule": "C₇H₁₄O — aldehyden én ketonen, onvertakt",
     "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
     "hint": "Schuif de C=O stap voor stap door de keten, van het uiteinde naar het midden. Geef elke stof een naam.",
     "omweg": "T",
     "goed": "Alice staat op. “Dit is het domste theekransje waar ik ooit ben geweest,” zegt ze — en ze ziet een deurtje in een boomstam.",
     "parallel": {
      "verhaal": "Nog één: “Acht koolstofatomen, alleen ketonen, onvertakt.”",
      "formule": "C₈H₁₆O — alleen ketonen, onvertakt",
      "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
      "hint": "Een keton heeft de C=O midden in de keten. Welke plaatsen geven verschillende namen?",
      "type": "getal",
      "antw": [
       "3"
      ],
      "fouten": {
       "2": "Kan de C=O ook dichter bij het midden zitten?",
       "4": "Alleen ketonen: octanal telt niet mee. Of heb je dubbelen?",
       "5": "Sommige zijn dezelfde stof, van de andere kant genummerd.",
       "6": "Sommige zijn dezelfde stof, van de andere kant genummerd."
      },
      "zo": "octaan-2-on, octaan-3-on en octaan-4-on. Dus <b>3</b>.",
      "id": "p6"
     },
     "antw": [
      "4"
     ],
     "fouten": {
      "1": "De C=O kan op meer plekken zitten dan aan het uiteinde.",
      "3": "Vergeet het aldehyde niet: de C=O kan ook aan het uiteinde zitten.",
      "5": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
      "6": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
      "7": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam."
     },
     "zo": "heptanal, heptaan-2-on, heptaan-3-on en heptaan-4-on. ‘Heptaan-5-on’ is heptaan-3-on van de andere kant. Dus <b>4</b>."
    },
    {
     "id": "h7",
     "type": "naam",
     "verhaal": "De Hoedenmaker laat een druppel hexaan-2-ol in zijn thee vallen. “Met wat zuurstof wordt dit iets heel anders!”",
     "vraag": "Geef de naam van de stof die ontstaat als hexaan-2-ol reageert met zuurstof.",
     "hint": "Zit de OH aan het uiteinde of midden in de keten?",
     "omweg": "O",
     "goed": "“Een keton!” roept de Hoedenmaker. “Schuif op, schuif op!”",
     "parallel": {
      "verhaal": "De Haas gooit heptaan-1-ol in de suikerpot. “Ook met zuurstof!”",
      "vraag": "Geef de naam van de stof die ontstaat als heptaan-1-ol reageert met zuurstof.",
      "hint": "Zit de OH aan het uiteinde of midden in de keten?",
      "type": "naam",
      "antw": [
       "heptanal",
       "heptaan-1-al"
      ],
      "fouten": {
       "heptaan-1-on": "Een C=O aan het uiteinde van de keten: dat is geen keton. Wat dan?",
       "heptaan-1-ol": "Dat is de beginstof."
      },
      "goedMaar": {
       "heptaan-1-al": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een aldehyde zit de C=O altijd aan het uiteinde, dus zonder plaatsnummer. De juiste naam is <b>heptanal</b>."
      },
      "zo": "De OH zit aan het uiteinde (een primair alkanol). Er ontstaat een aldehyde: <b>heptanal</b>.",
      "id": "p7"
     },
     "antw": [
      "hexaan-2-on"
     ],
     "fouten": {
      "hexanal": "Waar zit de OH in hexaan-2-ol: aan het uiteinde of midden in de keten?",
      "hexaan-2-ol": "Dat is de beginstof. Wat ontstaat er als de OH-groep een C=O wordt?",
      "hexaanzuur": "Een carbonzuur kan alleen ontstaan uit een aldehyde. Wat ontstaat er uit een OH in het midden?"
     },
     "zo": "De OH zit aan C-atoom 2, midden in de keten (een secundair alkanol). Er ontstaat een keton: <b>hexaan-2-on</b>."
    },
    {
     "id": "h8",
     "type": "vergelijking",
     "verhaal": "Op het tafelkleed staat de reactie van hexaan-3-ol met zuurstof. De getallen zijn weggeveegd met een theelepeltje.",
     "vraag": "Maak de reactievergelijking kloppend.",
     "links": [
      {
       "f": "C₆H₁₄O",
       "a": {
        "C": 6,
        "H": 14,
        "O": 1
       }
      },
      {
       "f": "O₂",
       "a": {
        "O": 2
       }
      }
     ],
     "rechts": [
      {
       "f": "C₆H₁₂O",
       "a": {
        "C": 6,
        "H": 12,
        "O": 1
       }
      },
      {
       "f": "H₂O",
       "a": {
        "H": 2,
        "O": 1
       }
      }
     ],
     "hint": "Per molecuul alkanol gaan er 2 H-atomen af. Hoeveel O₂ is er nodig voor twee moleculen?",
     "omweg": "O",
     "goed": "De Slaapmuis wordt even wakker en knikt.",
     "parallel": {
      "verhaal": "Op het servet staat de reactie van pentaan-3-ol met zuurstof.",
      "vraag": "Maak de reactievergelijking kloppend.",
      "links": [
       {
        "f": "C₅H₁₂O",
        "a": {
         "C": 5,
         "H": 12,
         "O": 1
        }
       },
       {
        "f": "O₂",
        "a": {
         "O": 2
        }
       }
      ],
      "rechts": [
       {
        "f": "C₅H₁₀O",
        "a": {
         "C": 5,
         "H": 10,
         "O": 1
        }
       },
       {
        "f": "H₂O",
        "a": {
         "H": 2,
         "O": 1
        }
       }
      ],
      "hint": "Per molecuul alkanol gaan er 2 H-atomen af. Hoeveel O₂ is er nodig voor twee moleculen?",
      "type": "vergelijking",
      "zo": "2 C₅H₁₂O + O₂ ⟶ 2 C₅H₁₀O + 2 H₂O",
      "id": "p8"
     },
     "zo": "2 C₆H₁₄O + O₂ ⟶ 2 C₆H₁₂O + 2 H₂O. Uit twee moleculen alkanol gaan 4 H-atomen; die vormen met de 2 O-atomen van één O₂ twee moleculen water."
    }
   ],
   "omwegen": {
    "K": {
     "personage": "K",
     "verhaal": "De Maartse Haas zet twee theepotten naast elkaar. “Kijk goed,” zegt hij. “Waar zit het deksel?”",
     "voorbeeld": {
      "tekst": "Een <b>carbonylgroep</b> is een C-atoom met een dubbele binding naar een O-atoom: <b>C=O</b>. Zit de C=O aan het <b>uiteinde</b> van de keten, dan is het een <b>aldehyde</b> (naam op <b>-al</b>). Zit de C=O <b>midden in</b> de keten, dan is het een <b>keton</b> (naam op <b>-on</b>). Let op: een –OH is géén C=O, dat is een alkanol.",
      "structuren": [
       {
        "label": "octanal · aldehyde",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           7,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           2
          ]
         ]
        }
       },
       {
        "label": "octaan-2-on · keton",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           1,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           1,
           8,
           2
          ]
         ]
        }
       }
      ],
      "uitwerking": "Bij octanal heeft het C-atoom van de C=O nog 1 H en maar één buur-C. Bij octaan-2-on zit de C=O tussen twee C-atomen."
     },
     "aanleiding": "Het ging mis bij het onderscheid tussen aldehyde en keton.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“Nu jij,” zegt de Haas.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         7,
         0
        ],
        [
         8,
         0
        ],
        [
         9,
         0
        ],
        [
         3,
         -1,
         "O"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         7,
         8,
         1
        ],
        [
         8,
         9,
         1
        ],
        [
         3,
         10,
         2
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Is het een aldehyde of een keton? Nummer daarna vanaf de kant die het dichtst bij de C=O zit.",
      "id": "oK",
      "antw": [
       "decaan-4-on"
      ],
      "fouten": {
       "decaan-7-on": "Nummer vanaf de kant die het dichtst bij de C=O zit.",
       "decanal": "De C=O zit midden in de keten: is het dan een aldehyde?",
       "decaan-4-al": "De C=O zit midden in de keten: welke uitgang hoort bij een keton?"
      },
      "zo": "Keton (C=O midden in de keten), van links op C-atoom 4: <b>decaan-4-on</b>."
     }
    },
    "N": {
     "personage": "N",
     "verhaal": "“Nummer één aan tafel!” roept de Hoedenmaker. “Bij een aldehyde zit de C=O altijd op plek één. Bij een keton: zo dicht mogelijk bij het begin.”",
     "voorbeeld": {
      "tekst": "Bij een <b>aldehyde</b> krijgt het C-atoom van de C=O altijd <b>nummer 1</b>; een plaatsnummer voor -al is niet nodig. Zijtakken nummer je vanaf dat C-atoom. Bij een <b>keton</b> nummer je zo dat de C=O een <b>zo laag mogelijk</b> nummer krijgt; dat nummer staat vóór -on.",
      "structuren": [
       {
        "label": "2-ethylhexanal",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           0,
           -1,
           "O"
          ],
          [
           1,
           1
          ],
          [
           1,
           2
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           0,
           6,
           2
          ],
          [
           1,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        }
       },
       {
        "label": "nonaan-3-on",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           6,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           6,
           9,
           2
          ]
         ]
        }
       }
      ],
      "uitwerking": "Links: de C=O zit aan het uiteinde, dus dat C-atoom is 1. De ethylgroep zit op 2: <b>2-ethylhexanal</b>. Rechts: van links zou de C=O op 7 zitten, van rechts op 3: <b>nonaan-3-on</b>."
     },
     "aanleiding": "Het ging mis bij het nummeren van een aldehyde of keton.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“En deze?” De Hoedenmaker tikt met zijn lepeltje op een kopje.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         7,
         0
        ],
        [
         8,
         0
        ],
        [
         9,
         0
        ],
        [
         8,
         -1,
         "O"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         7,
         8,
         1
        ],
        [
         8,
         9,
         1
        ],
        [
         8,
         10,
         2
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Nummer vanaf de kant die het dichtst bij de C=O zit.",
      "id": "oN",
      "antw": [
       "decaan-2-on"
      ],
      "fouten": {
       "decaan-9-on": "Nummer vanaf de kant die het dichtst bij de C=O zit.",
       "decanal": "De C=O zit niet aan het uiteinde: is het dan een aldehyde?"
      },
      "zo": "Van rechts genummerd zit de C=O op 2: <b>decaan-2-on</b>."
     }
    },
    "T": {
     "personage": "T",
     "verhaal": "De Rups is er ook, op een paddenstoel naast de tafel. “Schuif op,” zegt hij langzaam. “Eén plaats. En nog één. Tot je in het midden bent.”",
     "voorbeeld": {
      "tekst": "Zo vind je systematisch alle aldehyden en ketonen bij een formule: zet de C=O eerst aan het <b>uiteinde</b> (aldehyde) en <b>schuif</b> hem dan stap voor stap op naar het midden (ketonen). Geef elke stof een naam: wat voorbij het midden komt, is dezelfde stof van de andere kant. Een aldehyde en een keton met evenveel C-atomen zijn <b>isomeren</b> (CₙH₂ₙO).",
      "structuren": [
       {
        "label": "nonanal",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           8,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           2
          ]
         ]
        }
       },
       {
        "label": "nonaan-2-on",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           1,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           1,
           9,
           2
          ]
         ]
        }
       },
       {
        "label": "nonaan-3-on",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           2,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           2,
           9,
           2
          ]
         ]
        }
       },
       {
        "label": "nonaan-4-on",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           3,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           3,
           9,
           2
          ]
         ]
        }
       },
       {
        "label": "nonaan-5-on",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           4,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           4,
           9,
           2
          ]
         ]
        }
       }
      ],
      "uitwerking": "Onvertakt C₉H₁₈O: nonanal en nonaan-2-, 3-, 4- en 5-on. ‘Nonaan-6-on’ is nonaan-4-on van de andere kant. Dus <b>5</b> stoffen."
     },
     "aanleiding": "Het ging mis bij het systematisch vinden van alle mogelijkheden.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Tel maar,” zegt de Rups.",
      "formule": "C₁₀H₂₀O — alleen ketonen, onvertakt",
      "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
      "hint": "Schuif de C=O vanaf C-atoom 2 naar het midden en geef elke stof een naam.",
      "id": "oT",
      "antw": [
       "4"
      ],
      "fouten": {
       "3": "Kan de C=O ook precies in het midden zitten?",
       "5": "Alleen ketonen: het aldehyde telt niet mee.",
       "8": "Sommige zijn dezelfde stof, van de andere kant genummerd."
      },
      "zo": "decaan-2-on, 3-on, 4-on en 5-on. Dus <b>4</b>."
     }
    },
    "O": {
     "personage": "O",
     "verhaal": "De Slaapmuis opent één oog. “Uiteinde... aldehyde,” mompelt hij. “Midden... keton. Zzz.”",
     "voorbeeld": {
      "tekst": "Een alkanol reageert met zuurstof: de H van de OH-groep en een H van het C-atoom met de OH gaan eraf. Zo ontstaat een C=O.<br>OH aan het <b>uiteinde</b> (primair alkanol) → <b>aldehyde</b>. OH <b>midden</b> in de keten (secundair) → <b>keton</b>. Geen H aan dat C-atoom (tertiair) → geen reactie.",
      "uitwerking": "pentaan-1-ol → pentanal. pentaan-2-ol → pentaan-2-on.<br>2 C₅H₁₂O + O₂ ⟶ 2 C₅H₁₀O + 2 H₂O"
     },
     "aanleiding": "Een alkanol dat met zuurstof reageert: waar de OH zit, bepaalt wat er ontstaat. De Slaapmuis legt het uit (half slapend).",
     "makkelijk": {
      "id": "oO",
      "type": "naam",
      "verhaal": "“Jij,” mompelt de Slaapmuis. “Propaan-1-ol. Met zuurstof.”",
      "vraag": "Geef de naam van de stof die ontstaat.",
      "hint": "Zit de OH aan het uiteinde of in het midden?",
      "antw": [
       "propanal",
       "propaan-1-al"
      ],
      "goedMaar": {
       "propaan-1-al": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een aldehyde zit de C=O altijd aan het uiteinde, dus zonder plaatsnummer. De juiste naam is <b>propanal</b>."
      },
      "fouten": {
       "propanon": "Waar zit de OH in propaan-1-ol: aan het uiteinde of in het midden?"
      },
      "zo": "OH aan het uiteinde → aldehyde: <b>propanal</b>."
     }
    }
   },
   "exit": [
    {
     "tekst": "Het raadsel van de Hoedenmaker: “Waarom lijkt propanal op propanon?”",
     "formule": "propanal · propanon",
     "vraag": "Teken ze allebei. Hoeveel H-atomen heeft elk molecuul?",
     "hints": {
      "7": "Tel per C-atoom en vergeet niet dat de C=O twee bindingen kost.",
      "8": "De C=O telt als twee bindingen. Dat C-atoom heeft dus minder plek voor H."
     },
     "hint": "Teken de keten van 3 C-atomen, zet de =O op de juiste plek en vul elk C-atoom aan tot 4 bindingen.",
     "hz": "wl|6|0",
     "antwH": 424381106
    },
    {
     "tekst": "De Maartse Haas heeft dit molecuul getekend (zonder H-atomen):",
     "structuur": {
      "atomen": [
       "C",
       "C",
       "C",
       "C",
       "C"
      ],
      "bindingen": [
       1,
       1,
       1,
       1
      ],
      "takken": [
       {
        "bij": 3,
        "n": 1,
        "r": -1,
        "label": "O",
        "orde": 2
       }
      ]
     },
     "formule": "",
     "vraag": "Geef de naam. Welk plaatsnummer staat in de naam?",
     "hints": {
      "3": "Tel nog eens vanaf het dichtstbijzijnde uiteinde.",
      "4": "Nummer vanaf de kant die het dichtst bij de C=O zit."
     },
     "hint": "De C=O krijgt een zo laag mogelijk plaatsnummer.",
     "hz": "wl|6|1",
     "antwH": 2481121937
    },
    {
     "tekst": "De Slaapmuis mompelt in zijn slaap:",
     "formule": "keton · onvertakte keten van 5 C-atomen",
     "vraag": "Hoeveel van zulke ketonen bestaan er?",
     "hints": {
      "3": "Pentaan-4-on is pentaan-2-on, vanaf de andere kant genummerd.",
      "4": "Een C=O aan het uiteinde is geen keton meer.",
      "5": "Een C=O aan het uiteinde is geen keton meer."
     },
     "hint": "Schuif de C=O stap voor stap door de keten en geef elke stof een naam.",
     "hz": "wl|6|2",
     "antwH": 4268140936
    },
    {
     "tekst": "Op de theepot staat:",
     "formule": "3-methylbutanal",
     "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
     "hints": {
      "9": "Vergeet de H aan het C-atoom van de CHO-groep niet.",
      "11": "Tel per C-atoom: het C-atoom met de methylgroep heeft één H.",
      "12": "Het C-atoom van de CHO-groep heeft maar één H."
     },
     "hint": "Teken de keten van 4 C-atomen met de CHO-groep als C-atoom 1, zet de methylgroep op C-atoom 3 en vul aan met H.",
     "hz": "wl|6|3",
     "antwH": 1980693802
    }
   ],
   "ster": [
    {
     "tekst": "Onder het tafelkleed ligt nog een briefje:",
     "formule": "C₅H₁₀O — aldehyden én ketonen, ook vertakt",
     "vraag": "Hoeveel aldehyden en ketonen samen bestaan er met deze formule?",
     "hint": "Werk systematisch: eerst alle aldehyden (ketens van 5, 4 + methyl, 3 + twee methyl), daarna alle ketonen. Benoem ze om dubbelen te vinden.",
     "antw": "7",
     "intro": "In de theepot, naast de Slaapmuis, glinstert een gouden slotje. Het is maar voor heel weinig mensen te openen."
    }
   ],
   "na": {
    "plaat": "wonderland/platen/alice27a.gif",
    "tekst": [
     "“Ik geef het op,” zegt Alice. “Wat ís het antwoord?” — “Ik heb geen idee,” zegt de Hoedenmaker.",
     "Alice staat boos op en loopt weg. Als ze omkijkt, zijn de Hoedenmaker en de Haas de Slaapmuis in de theepot aan het proppen.",
     "Even verderop ziet ze een boom met een deurtje erin. Erachter: een huis waar een vreemde, scherpe geur uit komt. Peper. En azijn.",
     "Voor de deur staat een lakei — met een vissenkop."
    ]
   },
   "geheimIntro": "In de theepot, naast de Slaapmuis, glinstert een gouden slotje. Het is maar voor heel weinig mensen te openen.",
   "kluisIntro": "Onder de theetafel staat een schatkist met vier draaischijven. Wie hem opent, krijgt een edelsteen. Werk in je schrift. Als je alle getallen hebt ingevuld, zie je per getal of het klopt."
  },
  {
   "nr": 7,
   "titel": "De keuken van de Hertogin",
   "plek": "De keuken van de Hertogin",
   "leerdoelOud": "De carboxylgroep (–COOH) en de aminogroep (–NH₂) herkennen; carbonzuren (alkaanzuur) en amines (alkaanamine) benoemen met de juiste plaatsnummers en tekenen vanuit een naam",
   "plaat": "wonderland/platen/alice21a.gif",
   "scenePlaat": "wonderland/platen/alice21a.gif",
   "intro": [
    "Midden in het bos staat een huisje. Een lakei met een vissenkop overhandigt een enorme brief aan een lakei met een kikkerkop: “Voor de Hertogin. Een uitnodiging van de Koningin.”",
    "Alice glipt naar binnen. De keuken staat vol rook. Een kokkin roert in een ketel soep, en het ruikt naar azijn, peper en… vis."
   ],
   "scene": [
    "Een lakei met een vissenkop overhandigt een enorme brief aan een lakei met een kikkerkop: “Voor de Hertogin. Een uitnodiging van de Koningin — voor een partijtje croquet.”",
    "Alice glipt naar binnen. De keuken staat vol rook. Een kokkin roert in een ketel soep en strooit er peper in, en azijn, en nog meer peper. Iedereen niest — behalve de kokkin. En behalve een kat die grijnst bij de haard.",
    "“Er zit veel te veel peper in die soep!” proest Alice.",
    "“Alles heeft een moraal,” zegt de Hertogin, “als je het maar kunt vinden.” En ze gooit een pan naar de kokkin."
   ],
   "duur": "Ongeveer 25 minuten. Wat je in de les niet af krijgt, maak je thuis af.",
   "boekje": "Structuurformules tekenen oefen je in het boekje: les 7, opgave 3, 13 en 15, en de gouden sleutel.",
   "einde": "Alice loopt het bos in, achter de geur van taartjes aan. Maar onder de keukentafel wacht nog een schatkist…",
   "personages": {
    "Z": {
     "naam": "De kokkin",
     "plaat": "wonderland/platen/alice21a.gif"
    },
    "A": {
     "naam": "De Kolderkat",
     "plaat": "wonderland/platen/alice23a.gif"
    },
    "T": {
     "naam": "De Hoedenmaker",
     "plaat": "wonderland/platen/alice25a.gif"
    },
    "O": {
     "naam": "De Hertogin",
     "plaat": "wonderland/platen/alice22a.gif"
    }
   },
   "hoofdpad": [
    {
     "id": "h1",
     "type": "kies",
     "verhaal": "Uit een huis in het bos komt een vreselijke geur. Binnen, in de keuken van de Hertogin, staat een kokkin te roeren in een ketel. Op de plank staan zes potten met een tekening. “Zuur!” roept de kokkin. “Ik wil alleen de zure!”",
     "vraag": "Kies álle potten met een carbonzuur.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          7,
          -1,
          "O"
         ],
         [
          7,
          1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          2
         ],
         [
          7,
          9,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          7,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          2
         ]
        ]
       },
       "omweg": "Z",
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          0,
          1,
          "O"
         ],
         [
          3,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          0,
          5,
          2
         ],
         [
          0,
          6,
          1
         ],
         [
          3,
          7,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": true
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          0,
          -1,
          "N"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          0,
          6,
          1
         ]
        ]
       },
       "omweg": "A",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          5,
          -1,
          "O"
         ],
         [
          5,
          1,
          "O"
         ],
         [
          3,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          2
         ],
         [
          5,
          7,
          1
         ],
         [
          3,
          8,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": true
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          1,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          0,
          6,
          2
         ],
         [
          1,
          7,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": false
      }
     ],
     "hint": "Zoek bij elke tekening de groep aan het uiteinde. Zit er aan het eind-C een C=O én een OH?",
     "goed": "De kokkin gooit ze er alle drie in. De soep begint nog zuurder te ruiken.",
     "parallel": {
      "verhaal": "“En nu de vispotten!” Op de onderste plank staan nog zes potten.",
      "vraag": "Kies álle potten met een amine.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           1,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           1,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           8,
           -1,
           "O"
          ],
          [
           8,
           1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           2
          ],
          [
           8,
           10,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           6,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           0,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           0,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           1,
           -1,
           "N"
          ],
          [
           1,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           1,
           4,
           1
          ],
          [
           1,
           5,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           7,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           2
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Een amine heeft een N-atoom met twee H-atomen: –NH₂.",
      "type": "kies",
      "optieUitleg": {
       "B": "Hier zit een COOH-groep: een carbonzuur.",
       "D": "Hier zit een OH-groep, geen NH₂: een alkanol.",
       "F": "Hier zit een C=O aan het uiteinde: een aldehyde."
      },
      "zo": "Drie amines: <b>A</b>, <b>C</b> en <b>E</b>, elk met een –NH₂-groep.",
      "id": "p1"
     },
     "optieUitleg": {
      "B": "Aan het eind-C zit een C=O en een H, geen OH: een aldehyde.",
      "D": "Hier zit een NH₂-groep: een amine.",
      "F": "Aan het eind-C zit een C=O en een H, geen OH: een aldehyde."
     },
     "zo": "Drie carbonzuren: <b>A</b>, <b>C</b> en <b>E</b>. Steeds zit aan het eind-C een C=O én een OH (bij C links)."
    },
    {
     "id": "h2",
     "type": "naam",
     "verhaal": "Een lakei met een kikkerkop houdt Alice een pot voor. “Wat staat erop?” kwaakt hij. “Ik kan niet lezen.”",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0
       ],
       [
        3,
        0
       ],
       [
        4,
        0
       ],
       [
        5,
        0
       ],
       [
        6,
        0
       ],
       [
        6,
        -1,
        "O"
       ],
       [
        6,
        1,
        "O"
       ],
       [
        4,
        1
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        4,
        5,
        1
       ],
       [
        5,
        6,
        1
       ],
       [
        6,
        7,
        2
       ],
       [
        6,
        8,
        1
       ],
       [
        4,
        9,
        1
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Welk C-atoom krijgt bij een carbonzuur altijd nummer 1? Tel de keten vanaf daar.",
     "omweg": "Z",
     "goed": "“Aha,” kwaakt de lakei. Hij zet de pot ondersteboven terug.",
     "parallel": {
      "verhaal": "De lakei heeft nog een pot.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         0,
         -1,
         "O"
        ],
        [
         0,
         1,
         "O"
        ],
        [
         1,
         1
        ],
        [
         1,
         2
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         0,
         5,
         2
        ],
        [
         0,
         6,
         1
        ],
        [
         1,
         7,
         1
        ],
        [
         7,
         8,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Zoek de langste keten met het C-atoom van de COOH erin, en geef dat C-atoom nummer 1.",
      "type": "naam",
      "antw": [
       "2-ethylpentaanzuur",
       "2-ethylpentaan-1-zuur"
      ],
      "goedMaar": {
       "2-ethylpentaan-1-zuur": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een carbonzuur zit de COOH altijd aan C-atoom 1, dus zonder plaatsnummer. De juiste naam is <b>2-ethylpentaanzuur</b>."
      },
      "fouten": {
       "2-ethylbutaanzuur": "Tel de langste keten nog eens, vanaf het C-atoom van de COOH.",
       "2-propylbutaanzuur": "Is dit echt de langste keten? Probeer ook de route door de zijtak.",
       "4-ethylpentaanzuur": "Het C-atoom van de COOH krijgt nummer 1."
      },
      "zo": "Vanaf het C-atoom van de COOH (links) is de langste keten 5 lang → <b>pentaanzuur</b>. De ethylgroep zit op 2: <b>2-ethylpentaanzuur</b>.",
      "id": "p2"
     },
     "antw": [
      "3-methylheptaanzuur",
      "3-methylheptaan-1-zuur"
     ],
     "goedMaar": {
      "3-methylheptaan-1-zuur": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een carbonzuur zit de COOH altijd aan C-atoom 1, dus zonder plaatsnummer. De juiste naam is <b>3-methylheptaanzuur</b>."
     },
     "fouten": {
      "5-methylheptaanzuur": "Bij een carbonzuur krijgt het C-atoom van de COOH altijd nummer 1. Tel vanaf daar.",
      "3-methylhexaanzuur": "Het C-atoom van de COOH telt mee in de stamnaam.",
      "3-methylheptanal": "Kijk nog eens naar het eind-C: zit er een H of een OH aan?",
      "methylheptaanzuur": "Op welk C-atoom zit de methylgroep? Dat nummer hoort in de naam."
     },
     "zo": "Het C-atoom van de COOH (rechts) is C-atoom 1. Keten van 7 → <b>heptaanzuur</b>. Methyl op 3: <b>3-methylheptaanzuur</b>."
    },
    {
     "id": "h3",
     "type": "naam",
     "verhaal": "Een lakei met een vissenkop komt binnen. Hij ruikt naar… vis. In zijn hand een flesje.",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0
       ],
       [
        3,
        0
       ],
       [
        4,
        0
       ],
       [
        5,
        0
       ],
       [
        6,
        0
       ],
       [
        5,
        -1,
        "N"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        4,
        5,
        1
       ],
       [
        5,
        6,
        1
       ],
       [
        5,
        7,
        1
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze stof.",
     "hint": "Aan welk C-atoom zit de NH₂-groep? Nummer zo dat dat nummer zo laag mogelijk is.",
     "omweg": "A",
     "goed": "De vissenlakei buigt zo diep dat zijn pruik op de grond valt.",
     "parallel": {
      "verhaal": "Uit zijn zak haalt hij nog een flesje.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         7,
         0
        ],
        [
         5,
         1,
         "N"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         5,
         8,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Nummer vanaf de kant die het dichtst bij de NH₂-groep zit.",
      "type": "naam",
      "antw": [
       "octaan-3-amine"
      ],
      "fouten": {
       "octaan-6-amine": "Nummer vanaf de kant die het dichtst bij de NH₂-groep zit.",
       "octaanamine": "Aan welk C-atoom zit de NH₂-groep? Dat nummer hoort in de naam.",
       "3-octaanamine": "Het plaatsnummer staat vlak voor -amine: octaan-…-amine."
      },
      "zo": "Van rechts genummerd zit de NH₂ op 3: <b>octaan-3-amine</b>.",
      "id": "p3"
     },
     "antw": [
      "heptaan-2-amine"
     ],
     "fouten": {
      "heptaan-6-amine": "Nummer vanaf de kant die het dichtst bij de NH₂-groep zit.",
      "heptaanamine": "Aan welk C-atoom zit de NH₂-groep? Dat nummer hoort in de naam.",
      "2-heptaanamine": "Het plaatsnummer staat vlak voor -amine: heptaan-…-amine.",
      "heptaan-2-ol": "Kijk welk atoom er aan de keten zit: O of N?",
      "hexaan-2-amine": "Tel de C-atomen nog eens."
     },
     "zo": "7 C-atomen → <b>heptaan</b>. Van rechts genummerd zit de NH₂ op 2: <b>heptaan-2-amine</b>."
    },
    {
     "id": "h4",
     "type": "getal",
     "verhaal": "De Hertogin wiegt een baby die steeds harder niest. “Peper!” roept ze. Op het peperpotje staat een naam.",
     "formule": "4-methylpentaan-1-amine",
     "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
     "hint": "Teken de keten, zet de methylgroep en de NH₂-groep erop en vul elk C-atoom aan tot 4 bindingen. Vergeet de H-atomen aan de N niet.",
     "omweg": "A",
     "goed": "De baby niest. En niest nog eens.",
     "parallel": {
      "verhaal": "Op het zoutvaatje staat ook een naam.",
      "formule": "ethylbutaanzuur",
      "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
      "hint": "Teken de keten met de COOH aan C-atoom 1. Het C-atoom van de COOH heeft geen H aan zich; de OH wel.",
      "type": "getal",
      "antw": [
       "12"
      ],
      "fouten": {
       "10": "Tel de H-atomen aan de ethylgroep nog eens.",
       "11": "Vergeet de H van de OH-groep niet.",
       "13": "Het C-atoom van de COOH heeft zelf geen H.",
       "14": "Een C=O kost twee H. Het C-atoom van de COOH heeft zelf geen H."
      },
      "zo": "C₆H₁₂O₂: COOH (1 H) – CH(C₂H₅) (1 + 5 H) – CH₂ – CH₃ (2 + 3). Samen <b>12</b>.",
      "id": "p4"
     },
     "antw": [
      "15"
     ],
     "fouten": {
      "12": "Vergeet de H-atomen aan de methylgroep niet.",
      "13": "Vergeet de twee H-atomen aan de N niet.",
      "14": "Tel nog eens: aan de N zitten twee H-atomen.",
      "16": "Het C-atoom met de NH₂-groep heeft één H minder."
     },
     "zo": "C₆H₁₅N: H₂N–CH₂–CH₂–CH₂–CH(CH₃)–CH₃. 2 (aan N) + 2 + 2 + 2 + 1 + 3 + 3 = <b>15</b>."
    },
    {
     "id": "h5",
     "type": "kies",
     "verhaal": "“Hier, pas jij er maar even op,” zegt de Hertogin, en ze gooit Alice de baby toe. Op de wieg hangt een briefje: “C₇H₁₄O₂”. Daaronder zes tekeningen.",
     "vraag": "Kies álle tekeningen met de molecuulformule C₇H₁₄O₂.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          0,
          1,
          "O"
         ],
         [
          1,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          0,
          6,
          2
         ],
         [
          0,
          7,
          1
         ],
         [
          1,
          8,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          6,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          2
         ]
        ]
       },
       "omweg": "Z",
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          0,
          1,
          "O"
         ],
         [
          2,
          1
         ],
         [
          2,
          -1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          0,
          5,
          2
         ],
         [
          0,
          6,
          1
         ],
         [
          2,
          7,
          1
         ],
         [
          2,
          8,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": true
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          0,
          -1,
          "N"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          0,
          7,
          1
         ]
        ]
       },
       "omweg": "A",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          0,
          1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          0,
          8,
          2
         ],
         [
          0,
          9,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          0,
          1,
          "O"
         ],
         [
          3,
          1
         ],
         [
          3,
          2
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          0,
          5,
          2
         ],
         [
          0,
          6,
          1
         ],
         [
          3,
          7,
          1
         ],
         [
          7,
          8,
          1
         ]
        ]
       },
       "omweg": "Z",
       "goed": true
      }
     ],
     "hint": "Tel bij elke tekening de C-, H-, O- en N-atomen.",
     "goed": "Buiten begint de baby te knorren. Als Alice kijkt, is het geen baby meer — maar een biggetje.",
     "parallel": {
      "verhaal": "Op de achterkant van het briefje: “C₆H₁₅N”.",
      "vraag": "Kies álle tekeningen met de molecuulformule C₆H₁₅N.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           2,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           2,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           0,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           0,
           6,
           2
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           1,
           -1,
           "N"
          ],
          [
           2,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ],
          [
           2,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           1,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           1,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           5,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           5,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Tel de C-, H- en N-atomen. Vergeet de twee H-atomen aan de N niet.",
      "type": "kies",
      "optieUitleg": {
       "B": "C₆H₁₂O: hier zit geen N in.",
       "D": "C₇H₁₇N: tel de C-atomen nog eens.",
       "F": "C₆H₁₄O: een OH-groep, geen NH₂."
      },
      "zo": "Drie amines met C₆H₁₅N: <b>A</b> (hexaan-3-amine), <b>C</b> (3-methylpentaan-2-amine) en <b>E</b> (hexaan-1-amine).",
      "id": "p5"
     },
     "optieUitleg": {
      "B": "C₇H₁₄O: een aldehyde heeft maar één O-atoom.",
      "D": "C₇H₁₇N: hier zit geen O, maar een N.",
      "E": "C₈H₁₆O₂: tel de C-atomen nog eens."
     },
     "zo": "Drie carbonzuren met C₇H₁₄O₂: <b>A</b> (2-methylhexaanzuur), <b>C</b> (3,3-dimethylpentaanzuur) en <b>F</b> (de keten loopt door de ethylgroep: 4-methylhexaanzuur)."
    },
    {
     "id": "h6",
     "type": "getal",
     "verhaal": "Het biggetje draaft het bos in. Alice ruikt de soep nog. “Hoeveel verschillende vissige stoffen zitten daar wel niet in?” vraagt ze zich af.",
     "formule": "C₆H₁₅N — amines met een onvertakte keten",
     "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
     "hint": "Schuif de NH₂-groep stap voor stap van het uiteinde naar het midden van de keten. Geef elke stof een naam.",
     "omweg": "T",
     "goed": "Uit de verte waait een heerlijke geur aan: aardbeien, peren, ananas. Het komt uit de keuken van het paleis.",
     "parallel": {
      "verhaal": "En met één C-atoom meer?",
      "formule": "C₇H₁₇N — amines met een onvertakte keten",
      "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
      "hint": "Schuif de NH₂-groep van C-atoom 1 naar het midden. Welke plaatsen geven verschillende namen?",
      "type": "getal",
      "antw": [
       "4"
      ],
      "fouten": {
       "3": "Kan de NH₂ ook precies in het midden zitten?",
       "5": "Sommige zijn dezelfde stof, van de andere kant genummerd.",
       "6": "Sommige zijn dezelfde stof, van de andere kant genummerd.",
       "7": "Sommige zijn dezelfde stof, van de andere kant genummerd."
      },
      "zo": "heptaan-1-, 2-, 3- en 4-amine. Dus <b>4</b>.",
      "id": "p6"
     },
     "antw": [
      "3"
     ],
     "fouten": {
      "1": "De NH₂ kan op meer plekken zitten dan aan het uiteinde.",
      "2": "Kan de NH₂ ook dichter bij het midden zitten?",
      "4": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
      "5": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
      "6": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam."
     },
     "zo": "hexaan-1-amine, hexaan-2-amine en hexaan-3-amine. ‘Hexaan-4-amine’ is hexaan-3-amine van de andere kant. Dus <b>3</b>."
    },
    {
     "id": "h7",
     "type": "kies",
     "verhaal": "De kokkin zet potjes op het vuur. “Wat zuur wordt, mag in de soep,” bromt ze.",
     "vraag": "Kies álle stoffen die met zuurstof uiteindelijk een carbonzuur kunnen worden.",
     "opties": [
      {
       "label": "A",
       "tekst": "propanal",
       "goed": true
      },
      {
       "label": "B",
       "tekst": "butanon",
       "goed": false
      },
      {
       "label": "C",
       "tekst": "pentaan-1-ol",
       "goed": true
      },
      {
       "label": "D",
       "tekst": "pentaan-3-ol",
       "goed": false
      },
      {
       "label": "E",
       "tekst": "methylpropaan-2-ol",
       "goed": false
      },
      {
       "label": "F",
       "tekst": "hexanal",
       "goed": true
      }
     ],
     "hint": "Alleen een aldehyde reageert verder tot een carbonzuur. Welke stoffen zijn een aldehyde, of kunnen er een worden?",
     "omweg": "O",
     "goed": "“Zuur genoeg,” zegt de kokkin, en gooit er peper bij.",
     "parallel": {
      "verhaal": "Een tweede rij potjes.",
      "vraag": "Kies álle stoffen die met zuurstof uiteindelijk een carbonzuur kunnen worden.",
      "opties": [
       {
        "label": "A",
        "tekst": "ethanal",
        "goed": true
       },
       {
        "label": "B",
        "tekst": "propanon",
        "goed": false
       },
       {
        "label": "C",
        "tekst": "butaan-1-ol",
        "goed": true
       },
       {
        "label": "D",
        "tekst": "butaan-2-ol",
        "goed": false
       },
       {
        "label": "E",
        "tekst": "heptanal",
        "goed": true
       },
       {
        "label": "F",
        "tekst": "2-methylbutaan-2-ol",
        "goed": false
       }
      ],
      "hint": "Alleen een aldehyde reageert verder tot een carbonzuur. Welke stoffen zijn een aldehyde, of kunnen er een worden?",
      "type": "kies",
      "optieUitleg": {
       "B": "Propanon is een keton: er zit geen H aan de C=O.",
       "D": "De OH zit midden in de keten: er ontstaat een keton, en dat reageert niet verder.",
       "F": "De OH zit aan een C-atoom zonder H: dit alkanol reageert niet met zuurstof."
      },
      "zo": "Ethanal en heptanal zijn aldehyden. Butaan-1-ol wordt eerst butanal en daarna butaanzuur.",
      "id": "p7"
     },
     "optieUitleg": {
      "B": "Butanon is een keton: er zit geen H aan de C=O.",
      "D": "De OH zit midden in de keten: er ontstaat een keton, en dat reageert niet verder.",
      "E": "De OH zit aan een C-atoom zonder H: dit alkanol reageert niet met zuurstof."
     },
     "zo": "Propanal en hexanal zijn aldehyden. Pentaan-1-ol wordt eerst pentanal en daarna pentaanzuur."
    },
    {
     "id": "h8",
     "type": "vergelijking",
     "verhaal": "Op de pan staat de reactie van pentanal met zuurstof. De getallen zijn in de soep gevallen.",
     "vraag": "Maak de reactievergelijking kloppend.",
     "links": [
      {
       "f": "C₅H₁₀O",
       "a": {
        "C": 5,
        "H": 10,
        "O": 1
       }
      },
      {
       "f": "O₂",
       "a": {
        "O": 2
       }
      }
     ],
     "rechts": [
      {
       "f": "C₅H₁₀O₂",
       "a": {
        "C": 5,
        "H": 10,
        "O": 2
       }
      }
     ],
     "hint": "Per molecuul aldehyde komt er één O-atoom bij. Een molecuul O₂ heeft er twee.",
     "omweg": "O",
     "goed": "De Hertogin niest instemmend.",
     "parallel": {
      "verhaal": "Op het deksel staat de reactie van heptanal met zuurstof.",
      "vraag": "Maak de reactievergelijking kloppend.",
      "links": [
       {
        "f": "C₇H₁₄O",
        "a": {
         "C": 7,
         "H": 14,
         "O": 1
        }
       },
       {
        "f": "O₂",
        "a": {
         "O": 2
        }
       }
      ],
      "rechts": [
       {
        "f": "C₇H₁₄O₂",
        "a": {
         "C": 7,
         "H": 14,
         "O": 2
        }
       }
      ],
      "hint": "Per molecuul aldehyde komt er één O-atoom bij. Een molecuul O₂ heeft er twee.",
      "type": "vergelijking",
      "zo": "2 C₇H₁₄O + O₂ ⟶ 2 C₇H₁₄O₂",
      "id": "p8"
     },
     "zo": "2 C₅H₁₀O + O₂ ⟶ 2 C₅H₁₀O₂. Elk molecuul krijgt één O-atoom erbij; één O₂ is genoeg voor twee moleculen."
    }
   ],
   "omwegen": {
    "Z": {
     "personage": "Z",
     "verhaal": "De kokkin slaat met haar pollepel op de ketel. “Een zuur herken je aan het eind,” bromt ze. “Daar zit een C=O én een OH aan hetzelfde C-atoom.”",
     "voorbeeld": {
      "tekst": "Een <b>carbonzuur</b> heeft een <b>carboxylgroep</b>: een C-atoom met een <b>C=O</b> én een <b>OH</b> (–COOH). Dat C-atoom zit altijd aan het <b>uiteinde</b>, <b>telt mee</b> in de stamnaam en krijgt altijd <b>nummer 1</b>. De naam eindigt op <b>-zuur</b>: alkaanzuur. Let op: bij een aldehyde zit aan dat C-atoom een H in plaats van een OH.",
      "structuren": [
       {
        "label": "3-methylpentaanzuur",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           4,
           -1,
           "O"
          ],
          [
           4,
           1,
           "O"
          ],
          [
           2,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           2
          ],
          [
           4,
           6,
           1
          ],
          [
           2,
           7,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Het C-atoom van de COOH (rechts) is C-atoom 1. De keten is 5 lang → <b>pentaanzuur</b>. De methylgroep zit dan op 3: <b>3-methylpentaanzuur</b>."
     },
     "aanleiding": "Het ging mis bij het herkennen of benoemen van een carbonzuur.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“Nu jij,” zegt de kokkin, en ze strooit nog wat peper.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         7,
         0
        ],
        [
         8,
         0
        ],
        [
         9,
         0
        ],
        [
         0,
         -1,
         "O"
        ],
        [
         0,
         1,
         "O"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         7,
         8,
         1
        ],
        [
         8,
         9,
         1
        ],
        [
         0,
         10,
         2
        ],
        [
         0,
         11,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Tel alle C-atomen, ook het C-atoom van de COOH.",
      "id": "oZ",
      "antw": [
       "decaanzuur",
       "decaan-1-zuur"
      ],
      "goedMaar": {
       "decaan-1-zuur": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een carbonzuur zit de COOH altijd aan C-atoom 1, dus zonder plaatsnummer. De juiste naam is <b>decaanzuur</b>."
      },
      "fouten": {
       "nonaanzuur": "Tel de C-atomen nog eens, ook het C-atoom van de COOH.",
       "decanal": "Kijk naar het eind-C: zit er een H of een OH aan?"
      },
      "zo": "10 C-atomen, inclusief het C-atoom van de COOH: <b>decaanzuur</b>."
     }
    },
    "A": {
     "personage": "A",
     "verhaal": "In de hoek van de keuken verschijnt een grijns. “Vis,” zegt de Kolderkat, en hij snuift. “Dat is stikstof. Drie armen heeft dat.”",
     "voorbeeld": {
      "tekst": "Een <b>amine</b> heeft een <b>aminogroep</b>: –NH₂. Een N-atoom heeft <b>3 bindingen</b>: één naar het C-atoom en twee naar H-atomen. De naam is <b>alkaanamine</b>, met het plaatsnummer van de NH₂-groep ervoor. Nummer zo dat dat nummer <b>zo laag mogelijk</b> is.",
      "structuren": [
       {
        "label": "butaan-1-amine",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           0,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           0,
           4,
           1
          ]
         ]
        }
       },
       {
        "label": "pentaan-3-amine",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           2,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           2,
           5,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Links zit de NH₂ aan het uiteinde: <b>butaan-1-amine</b>. Rechts zit hij precies in het midden: van beide kanten C-atoom 3, <b>pentaan-3-amine</b>."
     },
     "aanleiding": "Het ging mis bij het herkennen of benoemen van een amine.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“En deze?” vraagt de Kat. Alleen zijn grijns is nog te zien.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         3,
         -1,
         "N"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         3,
         7,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Tel de C-atomen en zoek aan welk C-atoom de NH₂ zit.",
      "id": "oA",
      "antw": [
       "heptaan-4-amine"
      ],
      "fouten": {
       "heptaanamine": "Aan welk C-atoom zit de NH₂-groep? Dat nummer hoort in de naam.",
       "heptaan-4-ol": "Kijk welk atoom er aan de keten zit: O of N?"
      },
      "zo": "De NH₂ zit precies in het midden van 7 C-atomen: <b>heptaan-4-amine</b>."
     }
    },
    "T": {
     "personage": "T",
     "verhaal": "De Hoedenmaker steekt zijn hoofd door het raam. “Opschuiven! Altijd opschuiven! Tot je in het midden bent!”",
     "voorbeeld": {
      "tekst": "Zo vind je systematisch alle onvertakte amines bij een formule: zet de NH₂ eerst aan het <b>uiteinde</b> en <b>schuif</b> hem dan stap voor stap naar het midden. Geef elke stof een naam: wat voorbij het midden komt, is dezelfde stof van de andere kant.",
      "structuren": [
       {
        "label": "pentaan-1-amine",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           0,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           0,
           5,
           1
          ]
         ]
        }
       },
       {
        "label": "pentaan-2-amine",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           1,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ]
         ]
        }
       },
       {
        "label": "pentaan-3-amine",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           2,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           2,
           5,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "Onvertakt C₅H₁₃N: NH₂ op C-atoom 1, 2 of 3. ‘Pentaan-4-amine’ is pentaan-2-amine van de andere kant. Dus <b>3</b> stoffen."
     },
     "aanleiding": "Het ging mis bij het systematisch tellen.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Tel maar,” zegt de Hoedenmaker.",
      "formule": "C₈H₁₉N — amines met een onvertakte keten",
      "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
      "hint": "Schuif de NH₂ van C-atoom 1 naar het midden en geef elke stof een naam.",
      "id": "oT",
      "antw": [
       "4"
      ],
      "fouten": {
       "3": "Kan de NH₂ ook precies in het midden zitten?",
       "7": "Sommige zijn dezelfde stof, van de andere kant genummerd.",
       "8": "Sommige zijn dezelfde stof, van de andere kant genummerd."
      },
      "zo": "octaan-1-, 2-, 3- en 4-amine. Dus <b>4</b>."
     }
    },
    "O": {
     "personage": "O",
     "verhaal": "De Hertogin wiegt haar baby, die verdacht veel op een biggetje lijkt. “Moraal van het verhaal: wie een H heeft aan de C=O, wordt zuur!”",
     "voorbeeld": {
      "tekst": "Een <b>aldehyde</b> reageert met zuurstof tot een <b>carbonzuur</b>: de H aan de C=O wordt een OH. Een <b>keton</b> heeft geen H aan de C=O en reageert niet verder. Een primair alkanol wordt eerst een aldehyde en daarna een carbonzuur.",
      "uitwerking": "ethanal → ethaanzuur: 2 C₂H₄O + O₂ ⟶ 2 C₂H₄O₂.<br>ethanol → ethanal → ethaanzuur. Zo wordt wijn azijn."
     },
     "aanleiding": "Welke stof kan nog verder reageren? De Hertogin vertelt het, met een moraal erbij.",
     "makkelijk": {
      "id": "oO",
      "type": "naam",
      "verhaal": "“Jij,” zegt de Hertogin. “Butanal, met zuurstof.”",
      "vraag": "Geef de naam van de stof die ontstaat.",
      "hint": "De H aan de C=O wordt een OH.",
      "antw": [
       "butaanzuur",
       "butaan-1-zuur"
      ],
      "fouten": {
       "butanol": "Er komt zuurstof bij, geen waterstof.",
       "butaan-1-ol": "Er komt zuurstof bij, geen waterstof."
      },
      "goedMaar": {
       "butaan-1-zuur": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een carbonzuur zit de COOH altijd aan C-atoom 1, dus zonder plaatsnummer. De juiste naam is <b>butaanzuur</b>."
      },
      "zo": "<b>butaanzuur</b>"
     }
    }
   },
   "exit": [
    {
     "tekst": "In de soep zit ook:",
     "formule": "pentaanzuur",
     "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
     "hints": {
      "9": "Vergeet de H van de –OH in de COOH-groep niet.",
      "11": "De COOH-groep heeft maar één H.",
      "12": "Het C-atoom van de COOH-groep heeft geen H: het heeft al een =O en een –OH."
     },
     "hint": "Het C-atoom van de COOH-groep telt mee in de stamnaam: pentaanzuur heeft 5 C-atomen in totaal.",
     "hz": "wl|7|0",
     "antwH": 690962704
    },
    {
     "tekst": "De kokkin heeft dit op een pot geschreven (zonder H-atomen aan de C-atomen):",
     "structuur": {
      "atomen": [
       "C",
       "C",
       "C",
       "C"
      ],
      "bindingen": [
       1,
       1,
       1
      ],
      "takken": [
       {
        "bij": 1,
        "n": 1,
        "r": -1
       },
       {
        "bij": 3,
        "n": 1,
        "r": -1,
        "label": "O",
        "orde": 2
       },
       {
        "bij": 3,
        "n": 1,
        "r": 1,
        "label": "OH"
       }
      ]
     },
     "formule": "",
     "vraag": "Geef de naam. Welk plaatsnummer staat in de naam?",
     "hints": {
      "1": "Tel nog eens vanaf het C-atoom van de COOH-groep: dat is nummer 1.",
      "2": "Het C-atoom van de COOH-groep is altijd nummer 1. Begin daar met tellen."
     },
     "hint": "Het C-atoom van de COOH-groep is altijd C-atoom 1.",
     "hz": "wl|7|1",
     "antwH": 403535617
    },
    {
     "tekst": "De Kikker-Lakei snuift aan dit molecuul (zonder H-atomen aan de C-atomen):",
     "structuur": {
      "atomen": [
       "C",
       "C",
       "C",
       "C",
       "C"
      ],
      "bindingen": [
       1,
       1,
       1,
       1
      ],
      "takken": [
       {
        "bij": 3,
        "n": 1,
        "r": -1,
        "label": "NH₂"
       }
      ]
     },
     "formule": "",
     "vraag": "Geef de naam. Welk plaatsnummer staat in de naam?",
     "hints": {
      "3": "Tel nog eens vanaf het dichtstbijzijnde uiteinde.",
      "4": "Nummer vanaf de kant die het dichtst bij de NH₂ zit."
     },
     "hint": "De NH₂-groep krijgt een zo laag mogelijk plaatsnummer.",
     "hz": "wl|7|2",
     "antwH": 1319906675
    },
    {
     "tekst": "De Vis-Lakei ruikt naar:",
     "formule": "methylpropaan-2-amine",
     "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
     "hints": {
      "9": "Vergeet de twee H-atomen aan de N niet.",
      "10": "Tel per atoom: drie CH₃-groepen, één C zonder H, en een NH₂.",
      "12": "Het C-atoom met de NH₂ en de methylgroep heeft geen H meer."
     },
     "hint": "Teken een keten van 3 C-atomen, zet een methylgroep én de NH₂ op het middelste C-atoom, en vul aan met H.",
     "hz": "wl|7|3",
     "antwH": 1889753096
    }
   ],
   "ster": [
    {
     "tekst": "In de soep drijft een molecuul met beide groepen tegelijk — een aminozuur:",
     "formule": "2-aminopropaanzuur",
     "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
     "hint": "Begin bij de COOH-groep (C-atoom 1). Zet de NH₂ op C-atoom 2 en tel daarna per atoom de H-atomen.",
     "antw": "7",
     "intro": "In de soepketel glinstert iets: een gouden slotje. Het is maar voor heel weinig mensen te openen."
    }
   ],
   "na": {
    "plaat": "wonderland/platen/alice22a.gif",
    "tekst": [
     "De Hertogin gooit Alice de baby toe: “Hier, pas jij er maar even op. Ik moet naar het croquet van de Koningin!”",
     "Buiten begint de baby te knorren. En te knorren. Als Alice kijkt, is het geen baby meer — maar een biggetje. Ze zet het in het bos, en het draaft tevreden weg.",
     "Dan waait er een heerlijke geur aan. Aardbeien. Peren. Ananas.",
     "Het komt uit de keuken van het paleis. Daar bakt de Koningin van Harten haar taartjes."
    ]
   },
   "geheimIntro": "In de soepketel glinstert iets: een gouden slotje. Het is maar voor heel weinig mensen te openen.",
   "kluisIntro": "Onder de keukentafel staat een schatkist met vier draaischijven. Wie hem opent, krijgt een edelsteen. Werk in je schrift. Als je alle getallen hebt ingevuld, zie je per getal of het klopt."
  },
  {
   "nr": 8,
   "titel": "De taartjes van de Koningin",
   "plek": "De taartjes van de Koningin",
   "leerdoelOud": "De estergroep herkennen; aangeven uit welk alkaanzuur en alkanol een ester ontstaat (en terug); esters benoemen (alkylalkanoaat, één woord); de vorming van een ester en water weergeven",
   "plaat": "wonderland/platen/alice29a.gif",
   "scenePlaat": "wonderland/platen/alice01a.gif",
   "intro": [
    "Achter het theekransje ligt de tuin van het paleis. Uit de keuken komt een heerlijke geur: aardbeien, peren, ananas, banaan.",
    "De Koningin van Harten heeft taartjes laten bakken. Maar die geur komt niet van fruit — die komt uit flesjes."
   ],
   "scene": [
    "In de paleiskeuken staat de Koningin van Harten zelf aan het fornuis. Op lange tafels koelen taartjes af: aardbei, peer, ananas, banaan.",
    "“Mijn geheim,” fluistert de kokkin tegen Alice, “is dat er geen fruit in zit. Helemaal niets. Alleen een paar druppels uit deze flesjes.”",
    "Op de flesjes staan vreemde namen. Ethylbutanoaat. Pentylethanoaat. En ze ruiken precies naar fruit.",
    "Achter Alice glipt iemand de keuken uit: de Boer van Harten — met iets onder zijn mantel."
   ],
   "duur": "Ongeveer 25 minuten. Wat je in de les niet af krijgt, maak je thuis af.",
   "boekje": "Structuurformules tekenen oefen je in het boekje: les 8, opgave 15, en de gouden sleutel.",
   "einde": "De taartjes zijn klaar — maar er ontbreken er een paar. En in de provisiekast wacht nog een schatkist…",
   "personages": {
    "E": {
     "naam": "De Koningin van Harten",
     "plaat": "wonderland/platen/alice29a.gif"
    },
    "N": {
     "naam": "De Hoedenmaker",
     "plaat": "wonderland/platen/alice25a.gif"
    },
    "F": {
     "naam": "De Rups",
     "plaat": "wonderland/platen/alice15a.gif"
    },
    "Q": {
     "naam": "De Boer van Harten",
     "plaat": "wonderland/platen/alice01a.gif"
    }
   },
   "hoofdpad": [
    {
     "id": "h1",
     "type": "kies",
     "verhaal": "In de keuken van het paleis staan taartjes af te koelen. Ze ruiken naar aardbeien, peren en ananas. Op een plank staan zes flesjes geurstof. “De Koningin wil alleen de fruitige,” zegt de kok.",
     "vraag": "Kies álle flesjes met een ester.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0,
          "O"
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          2,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          2,
          8,
          2
         ]
        ]
       },
       "omweg": "E",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          7,
          -1,
          "O"
         ],
         [
          7,
          1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          2
         ],
         [
          7,
          9,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0,
          "O"
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          8,
          0
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": false
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0,
          "O"
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          2,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          2,
          8,
          2
         ]
        ]
       },
       "omweg": "E",
       "goed": true
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          8,
          0
         ],
         [
          3,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ],
         [
          3,
          9,
          2
         ]
        ]
       },
       "omweg": "E",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0,
          "O"
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          8,
          0
         ],
         [
          4,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ],
         [
          4,
          9,
          2
         ]
        ]
       },
       "omweg": "E",
       "goed": true
      }
     ],
     "hint": "Zoek bij elke tekening een C=O. Zit er direct naast dat C-atoom een O-atoom dat naar een volgend C-atoom gaat?",
     "goed": "De kok schenkt de drie flesjes leeg boven het deeg. De keuken ruikt naar een fruitmand.",
     "parallel": {
      "verhaal": "Op de plank erboven staan nog zes flesjes.",
      "vraag": "Kies álle flesjes met een ester.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0,
           "O"
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           3,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           3,
           9,
           2
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           8,
           -1,
           "O"
          ],
          [
           8,
           1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           2
          ],
          [
           8,
           10,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0,
           "O"
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           2,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           2,
           9,
           2
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0,
           "O"
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0,
           "O"
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           0,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           0,
           8,
           2
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           9,
           0
          ],
          [
           1,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           1
          ],
          [
           1,
           10,
           2
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Een ester heeft de groep –C(=O)–O– midden in het molecuul: een C=O met direct daarnaast een O tussen twee C-atomen.",
      "type": "kies",
      "optieUitleg": {
       "B": "Hier zit een COOH-groep: een carbonzuur.",
       "D": "Een O tussen twee C-atomen, maar geen C=O: een ether.",
       "F": "Een C=O midden in de keten zonder O ernaast: een keton."
      },
      "zo": "Drie esters: <b>A</b>, <b>C</b> en <b>E</b>. Bij E zit aan het C-atoom van de C=O nog een H: dat deel komt uit methaanzuur.",
      "id": "p1"
     },
     "optieUitleg": {
      "B": "Hier zit een C=O met een OH aan hetzelfde C-atoom: een carbonzuur.",
      "C": "Hier zit wel een O tussen twee C-atomen, maar geen C=O: een ether.",
      "E": "Hier zit een C=O midden in de keten, maar geen O ernaast: een keton."
     },
     "zo": "Drie esters: <b>A</b>, <b>D</b> en <b>F</b>. Steeds zit naast het C-atoom van de C=O een O-atoom dat naar een volgend C-atoom gaat: –C(=O)–O–."
    },
    {
     "id": "h2",
     "type": "naam",
     "verhaal": "Eén flesje heeft geen etiket. “Hoe heet dat?” vraagt de kok. “De Koningin wil van elke geur de naam weten. Anders… OFF WITH YOUR HEAD!”",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0
       ],
       [
        3,
        0
       ],
       [
        4,
        0
       ],
       [
        5,
        0
       ],
       [
        6,
        0,
        "O"
       ],
       [
        7,
        0
       ],
       [
        8,
        0
       ],
       [
        9,
        0
       ],
       [
        5,
        -1,
        "O"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        4,
        5,
        1
       ],
       [
        5,
        6,
        1
       ],
       [
        6,
        7,
        1
       ],
       [
        7,
        8,
        1
       ],
       [
        8,
        9,
        1
       ],
       [
        5,
        10,
        2
       ]
      ]
     },
     "vraag": "Geef de systematische naam van deze ester.",
     "hint": "Knip de ester tussen het C-atoom van de C=O en het O-atoom in de keten. Welk deel hoort bij het zuur, en welk bij het alkanol?",
     "omweg": "N",
     "goed": "De kok schrijft de naam op het flesje, met trillende hand.",
     "parallel": {
      "verhaal": "Er staat nog een flesje zonder etiket.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0,
         "O"
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         1,
         -1,
         "O"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         1,
         7,
         2
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze ester.",
      "hint": "Welke kant van het O-atoom heeft de C=O? Dat deel hoort bij het zuur en wordt het -oaat-deel.",
      "type": "naam",
      "antw": [
       "butylethanoaat"
      ],
      "geenSpatie": true,
      "fouten": {
       "ethylbutanoaat": "Welke kant van het O-atoom heeft de C=O? Dat deel hoort bij het zuur.",
       "butylmethanoaat": "Tel de C-atomen van het zuurdeel nog eens: het C-atoom van de C=O telt mee.",
       "butylethaanzuur": "Een ester heeft een naam op -oaat."
      },
      "zo": "Links (met de C=O): 2 C-atomen → uit ethaanzuur → ethanoaat. Rechts: 4 → uit butaan-1-ol → butyl. Samen: <b>butylethanoaat</b>.",
      "id": "p2"
     },
     "antw": [
      "propylhexanoaat"
     ],
     "geenSpatie": true,
     "fouten": {
      "hexylpropanoaat": "Welke kant van het O-atoom heeft de C=O? Dat deel hoort bij het zuur en wordt het -oaat-deel.",
      "propylpentanoaat": "Tel de C-atomen van het zuurdeel nog eens: het C-atoom van de C=O telt mee.",
      "propylhexaanzuur": "Een ester heeft een naam op -oaat.",
      "propaanhexanoaat": "Het alkanol-deel wordt een alkylgroep: propaan-1-ol → propyl.",
      "propyl-hexanoaat": "Bijna: de naam van een ester is één woord, zonder streepje."
     },
     "zo": "Knip tussen de C=O en de O. Links (met de C=O): 6 C-atomen → uit <b>hexaanzuur</b> → hexanoaat. Rechts: 3 C-atomen → uit <b>propaan-1-ol</b> → propyl. Samen: <b>propylhexanoaat</b>."
    },
    {
     "id": "h3",
     "type": "naam",
     "verhaal": "Op het receptenboek staat: “Voor de abrikozentaart: meng deze twee en verwarm met een beetje zwavelzuur.”",
     "formule": "pentaan-1-ol + propaanzuur",
     "vraag": "Geef de naam van de ester die ontstaat.",
     "hint": "Uit het alkanol komt het eerste deel van de naam (alkyl-), uit het zuur het tweede deel (-oaat).",
     "omweg": "N",
     "goed": "De abrikozentaart ruikt heerlijk. De kok glimlacht voor het eerst.",
     "parallel": {
      "verhaal": "Op de volgende bladzijde: “Voor de sinaasappeltaart:”",
      "formule": "methanol + octaanzuur",
      "vraag": "Geef de naam van de ester die ontstaat.",
      "hint": "Welk deel van de naam komt uit het alkanol, en welk deel uit het zuur?",
      "type": "naam",
      "antw": [
       "methyloctanoaat"
      ],
      "geenSpatie": true,
      "fouten": {
       "octylmethanoaat": "Welk deel van de naam komt uit het alkanol? Dat komt vooraan.",
       "methyloctaanzuur": "Een ester heeft een naam op -oaat.",
       "methanoloctanoaat": "Het alkanol-deel wordt een alkylgroep: methanol → methyl."
      },
      "zo": "Uit methanol: <b>methyl</b>. Uit octaanzuur: <b>octanoaat</b>. Samen: <b>methyloctanoaat</b>.",
      "id": "p3"
     },
     "antw": [
      "pentylpropanoaat"
     ],
     "geenSpatie": true,
     "fouten": {
      "propylpentanoaat": "Welk deel van de naam komt uit het alkanol? Dat komt vooraan.",
      "pentylpropaanzuur": "Een ester heeft een naam op -oaat.",
      "pentanolpropanoaat": "Het alkanol-deel wordt een alkylgroep: pentaan-1-ol → pentyl.",
      "pentaanpropanoaat": "Het alkanol-deel wordt een alkylgroep: pentaan-1-ol → pentyl."
     },
     "zo": "Uit pentaan-1-ol: <b>pentyl</b>. Uit propaanzuur: <b>propanoaat</b>. Samen: <b>pentylpropanoaat</b>."
    },
    {
     "id": "h4",
     "type": "kies",
     "verhaal": "De Boer van Harten sluipt de keuken in. Hij ruikt aan een flesje en fluistert: “Hieruit wil ik de beginstoffen terug.” Naast het flesje liggen zes tekeningen.",
     "volledig": {
      "atomen": [
       [
        0,
        0
       ],
       [
        1,
        0
       ],
       [
        2,
        0
       ],
       [
        3,
        0
       ],
       [
        4,
        0
       ],
       [
        5,
        0
       ],
       [
        6,
        0
       ],
       [
        7,
        0
       ],
       [
        8,
        0,
        "O"
       ],
       [
        9,
        0
       ],
       [
        10,
        0
       ],
       [
        7,
        -1,
        "O"
       ]
      ],
      "bindingen": [
       [
        0,
        1,
        1
       ],
       [
        1,
        2,
        1
       ],
       [
        2,
        3,
        1
       ],
       [
        3,
        4,
        1
       ],
       [
        4,
        5,
        1
       ],
       [
        5,
        6,
        1
       ],
       [
        6,
        7,
        1
       ],
       [
        7,
        8,
        1
       ],
       [
        8,
        9,
        1
       ],
       [
        9,
        10,
        1
       ],
       [
        7,
        11,
        2
       ]
      ]
     },
     "vraag": "Uit welke stoffen is deze ester gemaakt? Kies álle beginstoffen.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          1,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          7,
          -1,
          "O"
         ],
         [
          7,
          1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          2
         ],
         [
          7,
          9,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": true
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          1,
          -1,
          "O"
         ],
         [
          1,
          1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ],
         [
          1,
          3,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": false
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          7,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ]
        ]
       },
       "omweg": "E",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          7,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          2
         ]
        ]
       },
       "omweg": "E",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          1,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          2
         ]
        ]
       },
       "omweg": "E",
       "goed": false
      }
     ],
     "hint": "Knip de ester tussen het C-atoom van de C=O en het O-atoom in de keten. Zet aan beide kanten de OH of de H terug.",
     "goed": "“Precies,” fluistert de Boer van Harten. Hij stopt een taartje in zijn zak.",
     "parallel": {
      "verhaal": "Hij pakt een tweede flesje.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0,
         "O"
        ],
        [
         7,
         0
        ],
        [
         8,
         0
        ],
        [
         9,
         0
        ],
        [
         7,
         -1,
         "O"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         7,
         8,
         1
        ],
        [
         8,
         9,
         1
        ],
        [
         7,
         10,
         2
        ]
       ]
      },
      "vraag": "Uit welke stoffen is deze ester gemaakt? Kies álle beginstoffen.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           2,
           -1,
           "O"
          ],
          [
           2,
           1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           2
          ],
          [
           2,
           4,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           5,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           2,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           5,
           -1,
           "O"
          ],
          [
           5,
           1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           2
          ],
          [
           5,
           7,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           5,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           2
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           2,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           2
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "De kant met de C=O hoort bij het zuur; de kant met de –O–alkylgroep hoort bij het alkanol.",
      "type": "kies",
      "optieUitleg": {
       "C": "De C=O zit aan de kant met 3 C-atomen: die kant is het zuur, niet het alkanol.",
       "D": "De C=O zit aan de kant met 3 C-atomen: het zuur heeft dus 3 C-atomen.",
       "E": "Een aldehyde reageert niet tot een ester.",
       "F": "Een aldehyde reageert niet tot een ester."
      },
      "zo": "De kant met de C=O (3 C-atomen) wordt <b>propaanzuur</b>, de –O–hexylgroep wordt <b>hexaan-1-ol</b>. De ester heet hexylpropanoaat.",
      "id": "p4"
     },
     "optieUitleg": {
      "C": "Ethaanzuur heeft een C=O: maar in de ester zit de C=O aan de kant met 8 C-atomen.",
      "D": "Octaan-1-ol heeft geen C=O: maar in de ester zit de C=O aan de kant met 8 C-atomen.",
      "E": "Een aldehyde reageert niet tot een ester: daar is een zuur voor nodig.",
      "F": "Een aldehyde reageert niet tot een ester: daar is een alkanol voor nodig."
     },
     "zo": "Knip tussen de C=O en de O. De kant met de C=O (8 C-atomen) wordt <b>octaanzuur</b>, de –O–ethylgroep wordt <b>ethanol</b>. De ester heet ethyloctanoaat."
    },
    {
     "id": "h5",
     "type": "getal",
     "verhaal": "Op een taartje staat in suiker: “Butaan-1-ol en hexaanzuur.” “Hoeveel waterstof zit er in die geurstof?” vraagt de kok zich af.",
     "formule": "de ester uit butaan-1-ol en hexaanzuur",
     "vraag": "Hoeveel H-atomen heeft één molecuul van deze ester?",
     "hint": "Tel de H-atomen van het alkanol en het zuur op. Wat gaat er bij de reactie af?",
     "omweg": "F",
     "goed": "Het suikerschrift glinstert even, alsof het knipoogt.",
     "parallel": {
      "verhaal": "Op een ander taartje staat: “Ethanol en nonaanzuur.”",
      "formule": "de ester uit ethanol en nonaanzuur",
      "vraag": "Hoeveel H-atomen heeft één molecuul van deze ester?",
      "hint": "Bepaal de molecuulformules van het alkanol en het zuur, tel ze op en haal er H₂O af.",
      "type": "getal",
      "antw": [
       "22"
      ],
      "fouten": {
       "20": "Tel de H-atomen van ethanol nog eens.",
       "23": "Bij de reactie gaan 2 H-atomen weg (in H₂O), niet 1.",
       "24": "Bij de reactie komt water vrij: daarbij gaan 2 H-atomen weg."
      },
      "zo": "Ethanol C₂H₆O + nonaanzuur C₉H₁₈O₂ = C₁₁H₂₄O₃. Min H₂O: C₁₁H₂₂O₂ → <b>22</b> H-atomen.",
      "id": "p5"
     },
     "antw": [
      "20"
     ],
     "fouten": {
      "18": "Tel de H-atomen van het zuur nog eens: de OH telt ook mee.",
      "21": "Bij de reactie gaan 2 H-atomen weg (in H₂O), niet 1.",
      "22": "Bij de reactie komt water vrij: daarbij gaan 2 H-atomen weg.",
      "24": "Tel de H-atomen van het alkanol en het zuur nog eens, en haal er H₂O af."
     },
     "zo": "Butaan-1-ol C₄H₁₀O + hexaanzuur C₆H₁₂O₂ = C₁₀H₂₂O₃. Min H₂O: C₁₀H₂₀O₂ → <b>20</b> H-atomen."
    },
    {
     "id": "h6",
     "type": "kies",
     "verhaal": "Dan klinken er trompetten. De Koningin! Ze wijst naar zes taartjes. “Ik wil alleen de taartjes met C₆H₁₂O₂,” zegt ze. “En snel!”",
     "vraag": "Kies álle tekeningen met de molecuulformule C₆H₁₂O₂.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0,
          "O"
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          0,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          0,
          7,
          2
         ]
        ]
       },
       "omweg": "F",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          5,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          2
         ]
        ]
       },
       "omweg": "F",
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          0,
          -1,
          "O"
         ],
         [
          0,
          1,
          "O"
         ],
         [
          1,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          0,
          5,
          2
         ],
         [
          0,
          6,
          1
         ],
         [
          1,
          7,
          1
         ]
        ]
       },
       "omweg": "F",
       "goed": true
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0,
          "O"
         ],
         [
          6,
          0
         ],
         [
          4,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          4,
          7,
          2
         ]
        ]
       },
       "omweg": "F",
       "goed": true
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0,
          "O"
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          8,
          0
         ],
         [
          9,
          0
         ],
         [
          10,
          0
         ],
         [
          3,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ],
         [
          8,
          9,
          1
         ],
         [
          9,
          10,
          1
         ],
         [
          3,
          11,
          2
         ]
        ]
       },
       "omweg": "F",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          5,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ]
        ]
       },
       "omweg": "F",
       "goed": false
      }
     ],
     "hint": "Tel bij elke tekening de C-, H- en O-atomen.",
     "goed": "De Koningin eet ze alle drie op. “Waar is de rest?” Iemand heeft taartjes gestolen…",
     "parallel": {
      "verhaal": "“En nu C₈H₁₆O₂!”",
      "vraag": "Kies álle tekeningen met de molecuulformule C₈H₁₆O₂.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0,
           "O"
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           3,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           3,
           9,
           2
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           7,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           2
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           0,
           -1,
           "O"
          ],
          [
           0,
           1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           0,
           8,
           2
          ],
          [
           0,
           9,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0,
           "O"
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           7,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           7,
           9,
           2
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           7,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0,
           "O"
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           9,
           0
          ],
          [
           3,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           1
          ],
          [
           3,
           10,
           2
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Tel de atomen. Een ester en een carbonzuur met evenveel C-atomen zijn isomeren.",
      "type": "kies",
      "optieUitleg": {
       "B": "C₈H₁₆O: een aldehyde heeft maar één O-atoom.",
       "E": "C₈H₁₈O: een alkanol heeft maar één O-atoom.",
       "F": "C₉H₁₈O₂: tel de C-atomen nog eens."
      },
      "zo": "Drie stoffen met C₈H₁₆O₂: <b>A</b> (butylbutanoaat), <b>D</b> (hexylethanoaat) en <b>C</b> (octaanzuur).",
      "id": "p6"
     },
     "optieUitleg": {
      "B": "C₆H₁₂O: een aldehyde heeft maar één O-atoom.",
      "E": "C₁₀H₂₀O₂: tel de C-atomen nog eens.",
      "F": "C₆H₁₄O: een alkanol heeft maar één O-atoom."
     },
     "zo": "Drie stoffen met C₆H₁₂O₂: <b>A</b> (pentylmethanoaat), <b>D</b> (methylpentanoaat) en <b>C</b> (2-methylpentaanzuur). Esters en carbonzuren met evenveel C-atomen zijn isomeren."
    },
    {
     "id": "h7",
     "type": "formule",
     "verhaal": "De Koningin wil een taart die naar fruit ruikt. De bakker mengt hexaanzuur en ethanol.",
     "vraag": "Geef de molecuulformule van de ester die ontstaat.",
     "hint": "Tel de formules van het zuur en het alkanol op. Wat gaat er bij estervorming af?",
     "omweg": "Q",
     "goed": "De taart ruikt heerlijk. De Koningin glimlacht (heel even).",
     "parallel": {
      "verhaal": "Voor de tweede taart mengt de bakker butaanzuur en pentaan-1-ol.",
      "vraag": "Geef de molecuulformule van de ester die ontstaat.",
      "hint": "Tel de formules van het zuur en het alkanol op. Wat gaat er bij estervorming af?",
      "type": "formule",
      "antw": [
       "C9H18O2"
      ],
      "fouten": {
       "C9H20O3": "Vergeet het water niet: bij estervorming gaat er één H₂O af."
      },
      "zo": "butaanzuur C₄H₈O₂ + pentaan-1-ol C₅H₁₂O = C₉H₂₀O₃; min H₂O: <b>C₉H₁₈O₂</b> (pentylbutanoaat).",
      "id": "p7"
     },
     "antw": [
      "C8H16O2"
     ],
     "fouten": {
      "C8H18O3": "Vergeet het water niet: bij estervorming gaat er één H₂O af.",
      "C8H14O2": "Er gaat één molecuul water af: dat is 2 H-atomen en 1 O-atoom."
     },
     "zo": "hexaanzuur C₆H₁₂O₂ + ethanol C₂H₆O = C₈H₁₈O₃; min H₂O: <b>C₈H₁₆O₂</b> (ethylhexanoaat)."
    },
    {
     "id": "h8",
     "type": "naam",
     "verhaal": "Een oude taart ruikt niet meer naar fruit. De ester hexylmethanoaat heeft met water gereageerd tot een zuur en een alkanol.",
     "vraag": "Geef de naam van het alkanol dat ontstaat.",
     "hint": "Het eerste deel van de esternaam (alkyl-) komt uit het alkanol, het tweede deel (-oaat) uit het zuur.",
     "omweg": "Q",
     "goed": "“Wie heeft deze taart te lang laten staan?” brult de Koningin.",
     "parallel": {
      "verhaal": "Een tweede oude taart: de ester propylpentanoaat heeft met water gereageerd.",
      "vraag": "Geef de naam van het zuur dat ontstaat.",
      "hint": "Het eerste deel van de esternaam (alkyl-) komt uit het alkanol, het tweede deel (-oaat) uit het zuur.",
      "type": "naam",
      "antw": [
       "pentaanzuur",
       "pentaan-1-zuur"
      ],
      "fouten": {
       "propaanzuur": "Het eerste deel van de naam, propyl, komt uit het alkanol. Pentanoaat komt uit het zuur.",
       "pentanol": "Dat is een alkanol. Welk zuur ontstaat er?",
       "pentaan-1-ol": "Dat is een alkanol. Welk zuur ontstaat er?",
       "propaan-1-ol": "Dat is het alkanol. Welk zuur ontstaat er?"
      },
      "goedMaar": {
       "pentaan-1-zuur": "We rekenen dit goed, maar zo schrijf je de naam niet: bij een carbonzuur zit de COOH altijd aan C-atoom 1, dus zonder plaatsnummer. De juiste naam is <b>pentaanzuur</b>."
      },
      "zo": "Pentanoaat komt uit het zuur: <b>pentaanzuur</b>. Propyl komt uit het alkanol: propaan-1-ol.",
      "id": "p8"
     },
     "antw": [
      "hexaan-1-ol"
     ],
     "fouten": {
      "methanol": "Het eerste deel van de naam, hexyl, komt uit het alkanol. Methanoaat komt uit het zuur.",
      "hexanol": "Er bestaan meer hexanolen. Waar zit de OH?",
      "methaanzuur": "Dat is het zuur. Welk alkanol ontstaat er?",
      "hexaanzuur": "Het eerste deel van de naam, hexyl, komt uit het alkanol."
     },
     "zo": "Hexyl komt uit het alkanol: <b>hexaan-1-ol</b>. Methanoaat komt uit het zuur: methaanzuur."
    }
   ],
   "omwegen": {
    "E": {
     "personage": "E",
     "verhaal": "De Koningin van Harten tikt met haar scepter op een flesje. “Eerst de C=O zoeken,” snauwt ze. “Dáár knippen. En snel!”",
     "voorbeeld": {
      "tekst": "Een <b>ester</b> heeft de estergroep <b>–C(=O)–O–</b>: een C=O met direct daarnaast een O-atoom dat naar een volgend C-atoom gaat. Een ester ontstaat uit een <b>alkaanzuur</b> en een <b>alkanol</b> (er komt water bij vrij). Terugknippen: knip tussen het C-atoom van de C=O en het O-atoom in de keten. De kant <b>met de C=O</b> is het <b>zuur</b>, de kant met de –O–alkylgroep is het <b>alkanol</b>.",
      "structuren": [
       {
        "label": "methylheptanoaat",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0,
           "O"
          ],
          [
           8,
           0
          ],
          [
           6,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           6,
           9,
           2
          ]
         ]
        }
       }
      ],
      "uitwerking": "Links van de knip: 7 C-atomen met de C=O → <b>heptaanzuur</b>. Rechts: O–CH₃ → <b>methanol</b>. Samen: <b>methylheptanoaat</b>."
     },
     "aanleiding": "Het ging mis bij het herkennen of terugknippen van een ester.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Nu jij,” zegt de Koningin. “Of… je weet wel.”",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0,
         "O"
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ],
        [
         6,
         0
        ],
        [
         7,
         0
        ],
        [
         8,
         0
        ],
        [
         9,
         0
        ],
        [
         10,
         0
        ],
        [
         11,
         0
        ],
        [
         12,
         0
        ],
        [
         4,
         -1,
         "O"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         3,
         4,
         1
        ],
        [
         4,
         5,
         1
        ],
        [
         5,
         6,
         1
        ],
        [
         6,
         7,
         1
        ],
        [
         7,
         8,
         1
        ],
        [
         8,
         9,
         1
        ],
        [
         9,
         10,
         1
        ],
        [
         10,
         11,
         1
        ],
        [
         11,
         12,
         1
        ],
        [
         4,
         13,
         2
        ]
       ]
      },
      "vraag": "Hoeveel C-atomen komen uit het zuur?",
      "hint": "Zoek de C=O en knip tussen dat C-atoom en het O-atoom in de keten. Tel aan de kant van de C=O, het C-atoom van de C=O telt mee.",
      "id": "oE",
      "antw": [
       "9"
      ],
      "fouten": {
       "3": "Dat is de kant zonder C=O: die komt uit het alkanol.",
       "8": "Het C-atoom van de C=O telt ook mee bij het zuur.",
       "10": "Tel alleen de kant met de C=O."
      },
      "zo": "De kant met de C=O heeft <b>9</b> C-atomen (nonaanzuur); de andere kant 3 (propaan-1-ol). De ester heet propylnonanoaat."
     }
    },
    "N": {
     "personage": "N",
     "verhaal": "De Hoedenmaker zit aan het eind van de keukentafel, met een kopje thee. “De naam van een ester,” zegt hij, “begint met wie er als láátste bij kwam.”",
     "voorbeeld": {
      "tekst": "De naam van een ester is <b>alkylalkanoaat</b>, aan elkaar geschreven. Eerst het <b>alkyl</b>-deel: dat komt uit het <b>alkanol</b> (hexaan-1-ol → hexyl). Dan het <b>alkanoaat</b>-deel: dat komt uit het <b>zuur</b> (butaanzuur → butanoaat). In de tekening is het zuurdeel de kant met de C=O.",
      "structuren": [
       {
        "label": "hexylbutanoaat",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0,
           "O"
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           9,
           0
          ],
          [
           10,
           0
          ],
          [
           7,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           1
          ],
          [
           9,
           10,
           1
          ],
          [
           7,
           11,
           2
          ]
         ]
        }
       }
      ],
      "uitwerking": "Rechts van de O: 4 C-atomen met de C=O → uit <b>butaanzuur</b> → butanoaat. Links: 6 C-atomen → uit <b>hexaan-1-ol</b> → hexyl. Samen: <b>hexylbutanoaat</b>."
     },
     "aanleiding": "Het ging mis bij de naam van een ester.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“En deze?” vraagt de Hoedenmaker.",
      "formule": "heptaan-1-ol + ethaanzuur",
      "vraag": "Geef de naam van de ester die ontstaat.",
      "hint": "Welk deel van de naam komt uit het alkanol, en welk deel uit het zuur?",
      "id": "oN",
      "antw": [
       "heptylethanoaat"
      ],
      "geenSpatie": true,
      "fouten": {
       "ethylheptanoaat": "Welk deel van de naam komt uit het alkanol? Dat komt vooraan.",
       "heptylethaanzuur": "Een ester heeft een naam op -oaat.",
       "heptanolethanoaat": "Het alkanol-deel wordt een alkylgroep: heptaan-1-ol → heptyl."
      },
      "zo": "Uit heptaan-1-ol: <b>heptyl</b>. Uit ethaanzuur: <b>ethanoaat</b>. Samen: <b>heptylethanoaat</b>."
     }
    },
    "F": {
     "personage": "F",
     "verhaal": "De Rups is meegekomen, op een theeschoteltje. “Twee stoffen erin,” zegt hij langzaam. “Twee stoffen eruit. Maar één daarvan is… water.”",
     "voorbeeld": {
      "tekst": "Bij de vorming van een ester komt <b>water</b> vrij: de OH van het zuur en de H van de OH-groep van het alkanol. Dus: <b>molecuulformule ester = zuur + alkanol − H₂O</b>. Er verdwijnen geen C-atomen.",
      "structuren": [
       {
        "label": "pentylhexanoaat",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0,
           "O"
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           9,
           0
          ],
          [
           10,
           0
          ],
          [
           11,
           0
          ],
          [
           5,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           1
          ],
          [
           9,
           10,
           1
          ],
          [
           10,
           11,
           1
          ],
          [
           5,
           12,
           2
          ]
         ]
        }
       }
      ],
      "uitwerking": "Hexaanzuur C₆H₁₂O₂ + pentaan-1-ol C₅H₁₂O = C₁₁H₂₄O₃. Min H₂O: <b>C₁₁H₂₂O₂</b>."
     },
     "aanleiding": "Het ging mis bij de molecuulformule.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Reken maar,” zegt de Rups.",
      "formule": "de ester uit butaan-1-ol en pentaanzuur",
      "vraag": "Hoeveel H-atomen heeft één molecuul van deze ester?",
      "hint": "Tel de H-atomen van het alkanol en het zuur op en haal er 2 af (het water).",
      "id": "oF",
      "antw": [
       "18"
      ],
      "fouten": {
       "19": "Bij de reactie gaan 2 H-atomen weg (in H₂O), niet 1.",
       "20": "Bij de reactie komt water vrij: daarbij gaan 2 H-atomen weg."
      },
      "zo": "Butaan-1-ol C₄H₁₀O + pentaanzuur C₅H₁₀O₂ = C₉H₂₀O₃. Min H₂O: C₉H₁₈O₂ → <b>18</b>."
     }
    },
    "Q": {
     "personage": "Q",
     "verhaal": "De Boer van Harten likt stiekem aan een taartje. “Zuur plus alkanol wordt ester plus water,” fluistert hij. “En met water kan het weer terug.”",
     "voorbeeld": {
      "tekst": "<b>Estervorming</b>: zuur + alkanol ⟶ ester + water. De formule van de ester is zuur + alkanol − H₂O.<br><b>Hydrolyse</b>: ester + water ⟶ zuur + alkanol. Het alkyl-deel van de naam komt uit het alkanol, het alkanoaat-deel uit het zuur.",
      "uitwerking": "propaanzuur C₃H₆O₂ + ethanol C₂H₆O ⟶ ethylpropanoaat C₅H₁₀O₂ + H₂O."
     },
     "aanleiding": "Estervorming en hydrolyse zijn elkaars omgekeerde. De Boer van Harten laat het zien.",
     "makkelijk": {
      "id": "oQ",
      "type": "formule",
      "verhaal": "“Jij,” fluistert de Boer. “Ethaanzuur en methanol.”",
      "vraag": "Geef de molecuulformule van de ester die ontstaat.",
      "hint": "Ethaanzuur is C₂H₄O₂, methanol is CH₄O. Er gaat één H₂O af.",
      "antw": [
       "C3H6O2"
      ],
      "fouten": {
       "C3H8O3": "Vergeet het water niet: bij estervorming gaat er één H₂O af."
      },
      "zo": "C₂H₄O₂ + CH₄O − H₂O = <b>C₃H₆O₂</b> (methylethanoaat)."
     }
    }
   },
   "exit": [
    {
     "tekst": "De aardbeientaart: de ester uit",
     "formule": "propaan-1-ol + butaanzuur",
     "vraag": "Geef de naam van de ester. Hoeveel C-atomen heeft de ester?",
     "hints": {
      "6": "Bij de estervorming verdwijnt er geen C-atoom. Tel de C-atomen van het zuur en het alkanol bij elkaar op.",
      "8": "Bij de estervorming verdwijnt er geen C-atoom — en er komt er ook geen bij."
     },
     "hint": "Tel de C-atomen van het zuur en van het alkanol. Water bevat geen C.",
     "hz": "wl|8|0",
     "antwH": 1796288395
    },
    {
     "tekst": "Op een flesje staat deze ester (zonder H-atomen aan de C-atomen):",
     "structuur": {
      "atomen": [
       "C",
       "C",
       "C",
       "O",
       "C",
       "C",
       "C",
       "C"
      ],
      "bindingen": [
       1,
       1,
       1,
       1,
       1,
       1,
       1
      ],
      "takken": [
       {
        "bij": 2,
        "n": 1,
        "r": -1,
        "label": "O",
        "orde": 2
       }
      ]
     },
     "formule": "",
     "vraag": "Uit welk alkanol is deze ester gemaakt? Hoeveel C-atomen heeft dat alkanol?",
     "hints": {
      "3": "De kant met de C=O hoort bij het zuur, niet bij het alkanol.",
      "7": "Knip de ester tussen de C=O-kant en de –O–alkyl-kant. Tel alleen de alkanol-kant."
     },
     "hint": "Knip tussen de C=O en de O in de keten. De kant met de C=O hoort bij het zuur.",
     "hz": "wl|8|1",
     "antwH": 3667195489
    },
    {
     "tekst": "De perentaart: de ester uit",
     "formule": "ethanol + pentaanzuur",
     "vraag": "Hoeveel H-atomen heeft de ester?",
     "hints": {
      "12": "Tel nog eens: alleen de H-atomen van het watermolecuul verdwijnen.",
      "15": "Er wordt een heel watermolecuul afgesplitst: twee H-atomen.",
      "16": "Bij de estervorming wordt water afgesplitst. Welke H-atomen verdwijnen daarbij?"
     },
     "hint": "Tel de H-atomen van het zuur en het alkanol bij elkaar op, en haal de H-atomen van het afgesplitste water eraf.",
     "hz": "wl|8|2",
     "antwH": 2002230625
    },
    {
     "tekst": "De bananentaart ruikt naar:",
     "formule": "pentylethanoaat",
     "vraag": "Hoeveel C-atomen komen uit het zuur?",
     "hints": {
      "5": "Het pentyl-deel komt uit het alkanol. Het -anoaat-deel komt uit het zuur.",
      "7": "Niet de hele ester: alleen het deel dat uit het zuur komt."
     },
     "hint": "De naam van een ester: eerst het alkyl (uit het alkanol), dan het alkanoaat (uit het zuur).",
     "hz": "wl|8|3",
     "antwH": 59602253
    }
   ],
   "ster": [
    {
     "tekst": "Op het laatste flesje staat alleen een molecuulformule:",
     "formule": "C₄H₈O₂ — esters",
     "vraag": "Hoeveel verschillende esters bestaan er met deze formule?",
     "hint": "Verdeel de 4 C-atomen op alle mogelijke manieren over het zuur-deel en het alkanol-deel. Vergeet niet dat het alkanol ook vertakt kan zijn.",
     "antw": "4",
     "intro": "Onder de laatste taartvorm glinstert een gouden slotje. Het is maar voor heel weinig mensen te openen."
    }
   ],
   "na": {
    "plaat": "wonderland/platen/alice37a.gif",
    "tekst": [
     "Een trompet schalt door het paleis. Het Witte Konijn, in een heraut-mantel, rolt een perkament uit en leest voor:",
     "“De Koningin van Harten, zij bakte taartjes fijn, op een mooie zomerdag. Maar de Boer van Harten stal ze — en nam ze mee, zo schijnt.”",
     "“De rechtszaak begint!” roept iemand.",
     "En iedereen rent naar de grote zaal."
    ]
   },
   "geheimIntro": "Onder de laatste taartvorm glinstert een gouden slotje. Het is maar voor heel weinig mensen te openen.",
   "kluisIntro": "In de provisiekast staat een schatkist met vier draaischijven. Wie hem opent, krijgt een edelsteen. Werk in je schrift. Als je alle getallen hebt ingevuld, zie je per getal of het klopt."
  },
  {
   "nr": 9,
   "titel": "De rechtszaak",
   "plek": "De rechtszaak",
   "leerdoelOud": "Alles samen: naamgeving (ketens, vertakkingen, ringen, karakteristieke groepen), isomerie en H-atomen tellen in de hoekpuntnotatie — door elkaar",
   "plaat": "wonderland/platen/alice38a.gif",
   "scenePlaat": "wonderland/platen/alice38a.gif",
   "intro": [
    "In de rechtszaal is het een drukte van belang. De Koning en de Koningin van Harten zitten op hun troon. Op tafel staat een schaal taartjes.",
    "De Boer van Harten staat in ketens. “Hij heeft de taartjes gestolen!” roept de Koningin. Het Witte Konijn ontrolt een perkament: “Laat de bewijsstukken binnenkomen!”"
   ],
   "scene": [
    "In de grote zaal zit de Koning als rechter, met de kroon over zijn pruik. Naast hem de Koningin, met een gezicht als een donderwolk. Op een tafel in het midden: de taartjes. Voor de rechter staat de Boer van Harten — in ketenen.",
    "De jury bestaat uit twaalf dieren, die ijverig op leitjes schrijven. Niemand weet precies wat.",
    "“Lees de beschuldiging voor!” roept de Koning.",
    "Dan draait de Koning zich om naar Alice. “Jij, meisje. Jij hebt alles gezien. Jij moet de bewijsstukken ontcijferen.”"
   ],
   "duur": "Ongeveer 20 minuten. Wat je in de les niet af krijgt, maak je thuis af.",
   "boekje": "Structuurformules tekenen oefen je in het boekje: les 9, opgave 2, en de gouden sleutel.",
   "einde": "“Jullie zijn niets meer dan een pak speelkaarten!” roept Alice. De kaarten vliegen op — en Alice wordt wakker, met haar hoofd in de schoot van haar zus.",
   "personages": {
    "S": {
     "naam": "De Koning van Harten",
     "plaat": "wonderland/platen/alice38a.gif"
    },
    "I": {
     "naam": "De Rups",
     "plaat": "wonderland/platen/alice15a.gif"
    },
    "R": {
     "naam": "De Kolderkat",
     "plaat": "wonderland/platen/alice23a.gif"
    },
    "Q": {
     "naam": "Het Witte Konijn",
     "plaat": "wonderland/platen/alice37a.gif"
    }
   },
   "hoofdpad": [
    {
     "id": "h7",
     "type": "indeling",
     "verhaal": "De Koning legt zes bewijsstukken op tafel. Op elk stuk staat een reactie.",
     "vraag": "Welk soort reactie is elk bewijsstuk?",
     "items": [
      "C₈H₁₈ ⟶ C₅H₁₂ + C₃H₆",
      "C₄H₈ + H₂ ⟶ C₄H₁₀",
      "C₃H₈ + Cl₂ ⟶ C₃H₇Cl + HCl",
      "2 C₃H₆O + O₂ ⟶ 2 C₃H₆O₂",
      "C₅H₁₀ + H₂O ⟶ C₅H₁₂O",
      "2 C₄H₁₀O + O₂ ⟶ 2 C₄H₈O + 2 H₂O"
     ],
     "keuzes": [
      "kraken",
      "additie",
      "substitutie",
      "oxidatie"
     ],
     "hint": "Kraken: één stof valt uiteen. Additie: één product. Substitutie: ook HCl of HBr. Oxidatie: er reageert O₂ zonder dat er CO₂ ontstaat.",
     "omweg": "Q",
     "goed": "“Bewijsstuk geaccepteerd,” zegt de Koning plechtig.",
     "parallel": {
      "verhaal": "Nog zes bewijsstukken.",
      "vraag": "Welk soort reactie is elk bewijsstuk?",
      "items": [
       "C₂H₄ + Br₂ ⟶ C₂H₄Br₂",
       "C₁₀H₂₂ ⟶ C₆H₁₄ + 2 C₂H₄",
       "2 C₂H₆O + O₂ ⟶ 2 C₂H₄O + 2 H₂O",
       "C₂H₆ + Br₂ ⟶ C₂H₅Br + HBr",
       "2 CH₂O + O₂ ⟶ 2 CH₂O₂",
       "C₉H₂₀ ⟶ C₇H₁₆ + C₂H₄"
      ],
      "keuzes": [
       "kraken",
       "additie",
       "substitutie",
       "oxidatie"
      ],
      "hint": "Kraken: één stof valt uiteen. Additie: één product. Substitutie: ook HCl of HBr. Oxidatie: er reageert O₂ zonder dat er CO₂ ontstaat.",
      "type": "indeling",
      "rijen": [
       "additie",
       "kraken",
       "oxidatie",
       "substitutie",
       "oxidatie",
       "kraken"
      ],
      "rijHints": [
       "Er ontstaat één stof.",
       "Eén stof valt uiteen in kleinere.",
       "Er reageert O₂, maar er ontstaat geen CO₂.",
       "Er ontstaat ook HBr.",
       "Er reageert O₂, maar er ontstaat geen CO₂.",
       "Eén stof valt uiteen in twee kleinere."
      ],
      "id": "p7"
     },
     "rijen": [
      "kraken",
      "additie",
      "substitutie",
      "oxidatie",
      "additie",
      "oxidatie"
     ],
     "rijHints": [
      "Eén stof valt uiteen in twee kleinere.",
      "Er ontstaat één stof.",
      "Er ontstaat ook HCl.",
      "Er reageert O₂, maar er ontstaat geen CO₂.",
      "Er ontstaat één stof.",
      "Er reageert O₂, maar er ontstaat geen CO₂."
     ]
    },
    {
     "id": "h2",
     "type": "getal",
     "verhaal": "“Bewijsstuk B!” Een tekening met alleen lijnen. De Kolderkat grijnst vanaf de tribune.",
     "skelet": {
      "soort": "ring",
      "n": 5,
      "takken": [
       {
        "bij": 0,
        "lengte": 2
       },
       {
        "bij": 2,
        "lengte": 2
       }
      ]
     },
     "vraag": "Hoeveel H-atomen heeft dit molecuul?",
     "hint": "Ga elk hoekpunt en elk uiteinde langs en vul aan tot 4 bindingen. Op een ring-C-atoom met een zijtak zit één H minder.",
     "omweg": "R",
     "goed": "De grijns op de tribune wordt breder.",
     "parallel": {
      "verhaal": "“Bewijsstuk B, achterkant!”",
      "skelet": {
       "soort": "ring",
       "n": 6,
       "cirkel": true,
       "takken": [
        {
         "bij": 0,
         "lengte": 4
        }
       ]
      },
      "vraag": "Hoeveel H-atomen heeft dit molecuul?",
      "hint": "In een benzeenring heeft elk C-atoom hoogstens één H. Op het C-atoom met de zijtak zit er geen.",
      "type": "getal",
      "antw": [
       "14"
      ],
      "fouten": {
       "5": "Vergeet de H-atomen aan de butylgroep niet.",
       "9": "Vergeet de H-atomen aan de butylgroep niet.",
       "15": "Op het ring-C-atoom met de zijtak zit geen H.",
       "20": "Dit is een benzeenring: elk ring-C-atoom heeft hoogstens één H."
      },
      "zo": "Ring: 5 H. Butylgroep: 2 + 2 + 2 + 3 = 9. Samen <b>14</b> (C₁₀H₁₄).",
      "zoH": true,
      "id": "p2"
     },
     "antw": [
      "18"
     ],
     "fouten": {
      "8": "Tel ook de H-atomen aan de ring.",
      "10": "Vergeet de H-atomen aan de ethylgroepen niet.",
      "19": "Op beide ring-C-atomen met een zijtak zit één H minder.",
      "20": "Op de ring-C-atomen met een zijtak zit één H minder."
     },
     "zo": "Ring: 3 C-atomen met 2 H en 2 met 1 H = 8. Twee ethylgroepen: 2 × 5 = 10. Samen <b>18</b> (C₉H₁₈).",
     "zoH": true
    },
    {
     "id": "h4",
     "type": "kies",
     "verhaal": "“Bewijsstuk D!” Op de taartjes van de Koningin zat ethylhexanoaat. In de zakken van de Boer vinden ze zes flesjes. “Welke daarvan hebben dezelfde formule?” vraagt de Koning.",
     "vraag": "Kies álle isomeren van ethylhexanoaat.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          7,
          -1,
          "O"
         ],
         [
          7,
          1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          2
         ],
         [
          7,
          9,
          1
         ]
        ]
       },
       "omweg": "I",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0,
          "O"
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          8,
          0
         ],
         [
          3,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ],
         [
          3,
          9,
          2
         ]
        ]
       },
       "omweg": "I",
       "goed": false
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0,
          "O"
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          8,
          0
         ],
         [
          3,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ],
         [
          3,
          9,
          2
         ]
        ]
       },
       "omweg": "I",
       "goed": true
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          7,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          2
         ]
        ]
       },
       "omweg": "I",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0,
          "O"
         ],
         [
          6,
          0
         ],
         [
          7,
          0
         ],
         [
          8,
          0
         ],
         [
          4,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ],
         [
          4,
          9,
          2
         ]
        ]
       },
       "omweg": "I",
       "goed": true
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          5,
          0
         ],
         [
          6,
          0
         ],
         [
          7,
          0,
          "O"
         ],
         [
          8,
          0
         ],
         [
          9,
          0
         ],
         [
          6,
          -1,
          "O"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          4,
          5,
          1
         ],
         [
          5,
          6,
          1
         ],
         [
          6,
          7,
          1
         ],
         [
          7,
          8,
          1
         ],
         [
          8,
          9,
          1
         ],
         [
          6,
          10,
          2
         ]
        ]
       },
       "omweg": "I",
       "goed": false
      }
     ],
     "hint": "Bepaal de molecuulformule van ethylhexanoaat en van elke tekening. Is het wel een ándere stof?",
     "goed": "“Dat zegt nog niets,” bromt de Boer. “Dezelfde formule is nog niet dezelfde stof.”",
     "parallel": {
      "verhaal": "In de andere zak: een flesje met hexaan-1-ol, en zes tekeningen.",
      "vraag": "Kies álle isomeren van hexaan-1-ol.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0,
           "O"
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           5,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           2
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           1,
           1
          ],
          [
           2,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ],
          [
           2,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           0,
           -1,
           "N"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           0,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           3,
           1
          ],
          [
           3,
           2
          ],
          [
           4,
           2,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0,
           "O"
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ]
         ]
        },
        "goed": true
       }
      ],
      "hint": "Een isomeer heeft dezelfde molecuulformule, maar is een andere stof. Controleer allebei.",
      "type": "kies",
      "optieUitleg": {
       "B": "C₆H₁₂O: een aldehyde heeft 2 H minder.",
       "D": "C₆H₁₅N: hier zit een N in plaats van een O.",
       "E": "Dit is hexaan-1-ol zelf, met een knik getekend: dezelfde stof, dus geen isomeer."
      },
      "zo": "Hexaan-1-ol is C₆H₁₄O. Isomeren: <b>A</b> (1-propoxypropaan), <b>C</b> (2-methylpentaan-3-ol) en <b>F</b> (1-ethoxybutaan).",
      "id": "p4"
     },
     "optieUitleg": {
      "B": "Dit is ethylhexanoaat zelf, gespiegeld: dezelfde stof, dus geen isomeer.",
      "D": "C₈H₁₆O: een aldehyde heeft maar één O-atoom.",
      "F": "C₉H₁₈O₂: tel de C-atomen nog eens."
     },
     "zo": "Ethylhexanoaat is C₈H₁₆O₂. Isomeren: <b>A</b> (octaanzuur), <b>C</b> (butylbutanoaat) en <b>E</b> (propylpentanoaat)."
    },
    {
     "id": "h5",
     "type": "kies",
     "verhaal": "“Getuige!” roept het Konijn. De Hoedenmaker komt binnen, met een kopje in de ene hand en een boterham in de andere. “Ik heb deze stof gezien,” zegt hij. “4-methylpentaan-2-amine. Maar ik weet niet meer welke tekening het was.”",
     "vraag": "Kies álle tekeningen van 4-methylpentaan-2-amine.",
     "opties": [
      {
       "label": "A",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          1,
          -1,
          "N"
         ],
         [
          3,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ],
         [
          3,
          6,
          1
         ]
        ]
       },
       "omweg": "S",
       "goed": true
      },
      {
       "label": "B",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          3,
          -1,
          "N"
         ],
         [
          1,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          3,
          5,
          1
         ],
         [
          1,
          6,
          1
         ]
        ]
       },
       "omweg": "S",
       "goed": true
      },
      {
       "label": "C",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          0,
          -1,
          "N"
         ],
         [
          3,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          0,
          5,
          1
         ],
         [
          3,
          6,
          1
         ]
        ]
       },
       "omweg": "S",
       "goed": false
      },
      {
       "label": "D",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          1,
          -1,
          "O"
         ],
         [
          3,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          2
         ],
         [
          3,
          6,
          1
         ]
        ]
       },
       "omweg": "S",
       "goed": false
      },
      {
       "label": "E",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          4,
          0
         ],
         [
          1,
          -1,
          "N"
         ],
         [
          2,
          1
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          1,
          5,
          1
         ],
         [
          2,
          6,
          1
         ]
        ]
       },
       "omweg": "S",
       "goed": false
      },
      {
       "label": "F",
       "volledig": {
        "atomen": [
         [
          0,
          0
         ],
         [
          1,
          0
         ],
         [
          2,
          0
         ],
         [
          3,
          0
         ],
         [
          3,
          1
         ],
         [
          3,
          -1
         ],
         [
          1,
          1,
          "N"
         ]
        ],
        "bindingen": [
         [
          0,
          1,
          1
         ],
         [
          1,
          2,
          1
         ],
         [
          2,
          3,
          1
         ],
         [
          3,
          4,
          1
         ],
         [
          3,
          5,
          1
         ],
         [
          1,
          6,
          1
         ]
        ]
       },
       "omweg": "S",
       "goed": true
      }
     ],
     "hint": "Geef elke tekening zelf een naam. Kijk naar de groep, de langste keten en de plaatsnummers.",
     "goed": "“Ja, die,” zegt de Hoedenmaker, en hij neemt per ongeluk een hap uit zijn kopje.",
     "parallel": {
      "verhaal": "De kokkin van de Hertogin wordt opgeroepen. “2-broom-4-methylpentaan,” zegt ze. “Die zat in de peper.”",
      "vraag": "Kies álle tekeningen van 2-broom-4-methylpentaan.",
      "opties": [
       {
        "label": "A",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           1,
           -1,
           "Br"
          ],
          [
           3,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ],
          [
           3,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "B",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           3,
           1,
           "Br"
          ],
          [
           1,
           -1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           3,
           5,
           1
          ],
          [
           1,
           6,
           1
          ]
         ]
        },
        "goed": true
       },
       {
        "label": "C",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           1,
           1
          ],
          [
           2,
           -1,
           "Br"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ],
          [
           2,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "D",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           1,
           -1,
           "Br"
          ],
          [
           2,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ],
          [
           2,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "E",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           1,
           -1,
           "Cl"
          ],
          [
           3,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           1
          ],
          [
           3,
           6,
           1
          ]
         ]
        },
        "goed": false
       },
       {
        "label": "F",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           0,
           -1,
           "Br"
          ],
          [
           2,
           1
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           0,
           4,
           1
          ],
          [
           2,
           5,
           1
          ]
         ]
        },
        "goed": false
       }
      ],
      "hint": "Geef elke tekening een naam: welk halogeen, en waar zitten de zijtakken?",
      "type": "kies",
      "optieUitleg": {
       "C": "Hier zit het Br-atoom op C-atoom 3 en de methylgroep op 2.",
       "D": "Hier zit de methylgroep op C-atoom 3.",
       "E": "Hier zit een Cl-atoom, geen Br-atoom.",
       "F": "Deze keten is 4 lang, met het Br-atoom aan het uiteinde."
      },
      "zo": "Twee tekeningen passen: <b>A</b> en <b>B</b> (gespiegeld). Br op 2, methyl op 4.",
      "id": "p5"
     },
     "optieUitleg": {
      "C": "Hier zit de NH₂-groep aan het uiteinde: 4-methylpentaan-1-amine.",
      "D": "Hier zit een C=O, geen NH₂: een keton.",
      "E": "Hier zit de methylgroep op C-atoom 3: 3-methylpentaan-2-amine."
     },
     "zo": "Drie tekeningen passen: <b>A</b> (recht), <b>B</b> (gespiegeld: van rechts genummerd) en <b>F</b> (de keten loopt aan het eind naar beneden)."
    },
    {
     "id": "h6",
     "type": "getal",
     "verhaal": "“De jury moet nog één ding uitrekenen,” zegt de Koning. De juryleden pakken hun leitjes.",
     "formule": "C₆H₁₄O — alkanolen met een onvertakte keten",
     "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
     "hint": "Schuif de OH-groep stap voor stap van het uiteinde naar het midden. Geef elke stof een naam.",
     "omweg": "I",
     "goed": "“Schuldig!” roept de Koningin. “Off with his head!” Maar Alice is ineens zo groot geworden dat niemand meer naar de Koningin luistert…",
     "parallel": {
      "verhaal": "“Nog een!” roept de Koningin.",
      "formule": "C₅H₁₂O — ethers met een onvertakte keten",
      "vraag": "Hoeveel verschillende stoffen passen bij deze beschrijving?",
      "hint": "Zet het O-atoom tussen twee C-atomen en schuif het door de keten. Geef elke ether een naam (alkoxyalkaan).",
      "type": "getal",
      "antw": [
       "2"
      ],
      "fouten": {
       "1": "Het O-atoom kan op meer plekken in de keten zitten.",
       "3": "Sommige zijn dezelfde ether, van de andere kant bekeken. Geef ze allemaal een naam.",
       "4": "Sommige zijn dezelfde ether, van de andere kant bekeken. Geef ze allemaal een naam."
      },
      "zo": "1-methoxybutaan (C–O–C–C–C–C) en 1-ethoxypropaan (C–C–O–C–C–C). Verder schuiven geeft dezelfde ethers. Dus <b>2</b>.",
      "id": "p6"
     },
     "antw": [
      "3"
     ],
     "fouten": {
      "2": "Kan de OH-groep ook dichter bij het midden zitten?",
      "4": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
      "5": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam.",
      "6": "Sommige zijn dezelfde stof, van de andere kant genummerd. Geef ze allemaal een naam."
     },
     "zo": "hexaan-1-ol, hexaan-2-ol en hexaan-3-ol. Dus <b>3</b>."
    },
    {
     "id": "h8",
     "type": "naam",
     "verhaal": "Het laatste bewijsstuk. Stof X is onvertakt en heeft de formule C₆H₁₂. X ontkleurt broomwater. Bij additie van water aan X ontstaat maar één alkanol, en dat alkanol reageert met zuurstof tot een keton.",
     "vraag": "Geef de naam van stof X.",
     "hint": "Waar moet de dubbele binding zitten, zodat de OH maar op één plek terecht kan komen?",
     "omweg": "Q",
     "goed": "“Schuldig!” roept de Koningin. “Eh, ik bedoel: opgelost.”",
     "parallel": {
      "verhaal": "Een tweede verdachte. Stof Y is onvertakt en heeft de formule C₈H₁₆. Y ontkleurt broomwater. Bij additie van water aan Y ontstaat maar één alkanol, en dat reageert met zuurstof tot een keton.",
      "vraag": "Geef de naam van stof Y.",
      "hint": "Waar moet de dubbele binding zitten, zodat de OH maar op één plek terecht kan komen?",
      "type": "naam",
      "antw": [
       "oct-4-een"
      ],
      "fouten": {
       "oct-1-een": "Uit oct-1-een kunnen twee alkanolen ontstaan.",
       "oct-2-een": "Uit oct-2-een kunnen twee alkanolen ontstaan.",
       "oct-3-een": "Uit oct-3-een kunnen twee alkanolen ontstaan."
      },
      "zo": "Alleen bij oct-4-een zit de dubbele binding precies in het midden: er ontstaat alleen octaan-4-ol. Y is <b>oct-4-een</b>.",
      "id": "p8"
     },
     "antw": [
      "hex-3-een"
     ],
     "fouten": {
      "hex-1-een": "Uit hex-1-een kunnen twee alkanolen ontstaan: hexaan-1-ol en hexaan-2-ol.",
      "hex-2-een": "Uit hex-2-een kunnen twee alkanolen ontstaan: hexaan-2-ol en hexaan-3-ol.",
      "cyclohexaan": "Ontkleurt cyclohexaan broomwater?",
      "hexaan-3-ol": "Dat is het alkanol. Welke stof is X?"
     },
     "zo": "Alleen bij hex-3-een geven beide C-atomen van de dubbele binding dezelfde stof: <b>hexaan-3-ol</b>. Dat is een secundair alkanol, en wordt met zuurstof hexaan-3-on. X is <b>hex-3-een</b>."
    }
   ],
   "omwegen": {
    "S": {
     "personage": "S",
     "verhaal": "De Koning tikt met zijn hamer. “Orde! Eerst de belangrijkste groep. Dan de rest.”",
     "voorbeeld": {
      "tekst": "<b>Stappenplan</b>: (1) Welke karakteristieke groep bepaalt de <b>uitgang</b> (-ol, -on, -al, -zuur, -amine)? (2) Zoek de <b>langste keten</b> waar die groep in of aan zit. (3) Nummer zo dat <b>die groep</b> het laagste nummer krijgt. (4) Zet de andere groepen (alkyl, halogeen) met hun nummer <b>ervoor</b>, op alfabet.",
      "structuren": [
       {
        "label": "5-chloorpentaan-2-on",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           1,
           -1,
           "O"
          ],
          [
           4,
           1,
           "Cl"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           1,
           5,
           2
          ],
          [
           4,
           6,
           1
          ]
         ]
        }
       }
      ],
      "uitwerking": "De C=O bepaalt de uitgang: <b>-on</b>. Keten van 5. Van links zit de C=O op 2 (van rechts op 4): dus van links nummeren. Het Cl-atoom zit dan op 5: <b>5-chloorpentaan-2-on</b>."
     },
     "aanleiding": "Het ging mis bij het stappenplan voor de naam.",
     "makkelijk": {
      "type": "naam",
      "verhaal": "“Nu jij,” zegt de Koning.",
      "volledig": {
       "atomen": [
        [
         0,
         0
        ],
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         2,
         -1,
         "O"
        ],
        [
         0,
         1,
         "Br"
        ]
       ],
       "bindingen": [
        [
         0,
         1,
         1
        ],
        [
         1,
         2,
         1
        ],
        [
         2,
         3,
         1
        ],
        [
         0,
         4,
         1
        ]
       ]
      },
      "vraag": "Geef de systematische naam van deze stof.",
      "hint": "Welke groep bepaalt de uitgang? Geef die groep het laagste nummer.",
      "id": "oS",
      "antw": [
       "3-broompropaan-1-ol"
      ],
      "fouten": {
       "1-broompropaan-3-ol": "De OH-groep bepaalt de uitgang: die moet het laagste nummer krijgen.",
       "3-broompropanol": "Aan welk C-atoom zit de OH-groep? Dat nummer hoort in de naam."
      },
      "zo": "OH op 1 (van rechts), Br dan op 3: <b>3-broompropaan-1-ol</b>."
     }
    },
    "I": {
     "personage": "I",
     "verhaal": "De Rups zit in de jurybank. “Isomeren,” zegt hij langzaam, “kunnen van een héél andere familie zijn.”",
     "voorbeeld": {
      "tekst": "<b>Isomeren</b> hebben dezelfde molecuulformule maar een andere structuur. Ze kunnen uit een andere stofklasse komen: een alkanol en een ether, een aldehyde en een keton, een carbonzuur en een ester. Bepaal dus altijd de <b>molecuulformule</b>, en controleer daarna of het echt een <b>andere stof</b> is.",
      "structuren": [
       {
        "label": "nonaanzuur · C₉H₁₈O₂",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0
          ],
          [
           8,
           0
          ],
          [
           8,
           -1,
           "O"
          ],
          [
           8,
           1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           2
          ],
          [
           8,
           10,
           1
          ]
         ]
        }
       },
       {
        "label": "ethylheptanoaat · C₉H₁₈O₂",
        "volledig": {
         "atomen": [
          [
           0,
           0
          ],
          [
           1,
           0
          ],
          [
           2,
           0
          ],
          [
           3,
           0
          ],
          [
           4,
           0
          ],
          [
           5,
           0
          ],
          [
           6,
           0
          ],
          [
           7,
           0,
           "O"
          ],
          [
           8,
           0
          ],
          [
           9,
           0
          ],
          [
           6,
           -1,
           "O"
          ]
         ],
         "bindingen": [
          [
           0,
           1,
           1
          ],
          [
           1,
           2,
           1
          ],
          [
           2,
           3,
           1
          ],
          [
           3,
           4,
           1
          ],
          [
           4,
           5,
           1
          ],
          [
           5,
           6,
           1
          ],
          [
           6,
           7,
           1
          ],
          [
           7,
           8,
           1
          ],
          [
           8,
           9,
           1
          ],
          [
           6,
           10,
           2
          ]
         ]
        }
       }
      ],
      "uitwerking": "Een carbonzuur en een ester, allebei C₉H₁₈O₂: <b>isomeren</b>."
     },
     "aanleiding": "Het ging mis bij het herkennen van isomeren.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Nu jij,” zegt de Rups.",
      "formule": "een isomeer van octaanzuur",
      "vraag": "Hoeveel H-atomen heeft één molecuul van dit isomeer?",
      "hint": "Een isomeer heeft dezelfde molecuulformule. Wat is de molecuulformule van octaanzuur?",
      "id": "oI",
      "antw": [
       "16"
      ],
      "fouten": {
       "14": "Een isomeer heeft precies dezelfde molecuulformule als octaanzuur.",
       "18": "Een isomeer heeft precies dezelfde molecuulformule als octaanzuur."
      },
      "zo": "Octaanzuur is C₈H₁₆O₂. Elk isomeer heeft ook <b>16</b> H-atomen."
     }
    },
    "R": {
     "personage": "R",
     "verhaal": "De Kolderkat verschijnt op de rand van de jurybank. “Weet je nog?” grijnst hij. “Wat iedereen weet, teken ik niet.”",
     "voorbeeld": {
      "tekst": "In de <b>hoekpuntnotatie</b> is elk hoekpunt en elk uiteinde een C-atoom. Vul elk C-atoom aan tot <b>4 bindingen</b> met H. Op een C-atoom met een zijtak zit <b>één H minder</b>.",
      "structuren": [
       {
        "label": "1-ethyl-2-methylcyclopentaan",
        "skelet": {
         "soort": "ring",
         "n": 5,
         "takken": [
          {
           "bij": 0,
           "lengte": 2
          },
          {
           "bij": 1,
           "lengte": 1
          }
         ]
        }
       }
      ],
      "uitwerking": "Ring: 3 C-atomen met 2 H, 2 C-atomen met 1 H (daar zit een zijtak) = 8. Ethyl: 5, methyl: 3. Samen <b>16</b> H: C₈H₁₆."
     },
     "aanleiding": "Het ging mis bij het lezen van de hoekpuntnotatie.",
     "makkelijk": {
      "type": "getal",
      "verhaal": "“Tel maar,” zegt de Kat.",
      "skelet": {
       "soort": "ring",
       "n": 6,
       "takken": [
        {
         "bij": 0,
         "lengte": 2
        },
        {
         "bij": 3,
         "lengte": 1
        }
       ]
      },
      "vraag": "Hoeveel H-atomen heeft dit molecuul?",
      "hint": "Ga elk hoekpunt en elk uiteinde langs.",
      "id": "oR",
      "antw": [
       "18"
      ],
      "fouten": {
       "10": "Tel ook de H-atomen aan de ring.",
       "19": "Op beide ring-C-atomen met een zijtak zit één H minder.",
       "20": "Op de ring-C-atomen met een zijtak zit één H minder."
      },
      "zo": "Ring: 4 C-atomen met 2 H en 2 met 1 H = 10. Ethyl 5, methyl 3. Samen <b>18</b>.",
      "zoH": true
     }
    },
    "Q": {
     "personage": "Q",
     "verhaal": "Het Witte Konijn rolt een perkamentrol uit en leest voor: “De reacties, in volgorde van het hof!”",
     "voorbeeld": {
      "tekst": "<b>Kraken</b>: een lang alkaan ⟶ een korter alkaan + een alkeen. <b>Additie</b>: H₂, Br₂ of H₂O koppelt aan een C=C; er ontstaat één stof. <b>Substitutie</b>: een H wordt vervangen door Cl of Br; er ontstaat ook HCl of HBr. <b>Oxidatie</b>: alkanol ⟶ aldehyde of keton, aldehyde ⟶ carbonzuur.",
      "uitwerking": "Bij additie van water aan een alkeen komt de OH op één van de twee C-atomen van de dubbele binding. Zit de dubbele binding precies in het midden van een onvertakte keten, dan geven beide plekken dezelfde stof."
     },
     "aanleiding": "Het Witte Konijn zet alle reacties nog eens op een rij.",
     "makkelijk": {
      "id": "oQ",
      "type": "kies",
      "enkel": true,
      "verhaal": "“Eén vraag maar,” zegt het Konijn.",
      "formule": "C₃H₆ + Br₂ ⟶ C₃H₆Br₂",
      "vraag": "Welk soort reactie is dit?",
      "hint": "Hoeveel stoffen ontstaan er?",
      "opties": [
       {
        "label": "Additie",
        "tekst": "Additie"
       },
       {
        "label": "Substitutie",
        "tekst": "Substitutie"
       },
       {
        "label": "Kraken",
        "tekst": "Kraken"
       },
       {
        "label": "Oxidatie",
        "tekst": "Oxidatie"
       }
      ],
      "antw": [
       "Additie"
      ],
      "zo": "Er ontstaat één stof: <b>additie</b> van broom aan propeen."
     }
    }
   },
   "exit": [
    {
     "tekst": "Bewijsstuk A — een kruimel op de mouw van de Boer bevat:",
     "formule": "2-methylbutaan-1-ol",
     "vraag": "Teken de structuur. Hoeveel H-atomen heeft het molecuul?",
     "hints": {
      "10": "Vergeet de H-atomen aan de methylgroep niet.",
      "11": "Vergeet de H van de OH-groep niet.",
      "14": "Een alkanol heeft evenveel H-atomen als het alkaan met dezelfde keten."
     },
     "hint": "Teken de keten van 4 C-atomen, zet de OH op C-atoom 1 en de methylgroep op C-atoom 2, en vul aan met H.",
     "hz": "wl|9|0",
     "antwH": 3495435880
    },
    {
     "tekst": "Bewijsstuk B — een tekening in hoekpuntnotatie:",
     "skelet": {
      "soort": "ring",
      "n": 6,
      "takken": [
       {
        "bij": 0,
        "lengte": 1,
        "hoek": -35
       },
       {
        "bij": 0,
        "lengte": 1,
        "hoek": 35
       }
      ]
     },
     "formule": "",
     "vraag": "Hoeveel H-atomen zitten er aan het ring-C-atoom met de twee methylgroepen?",
     "hints": {
      "1": "Dit C-atoom heeft al vier bindingen naar andere C-atomen: twee in de ring en twee naar de methylgroepen.",
      "2": "Tel de bindingen van dit ene C-atoom. Hoeveel plek is er nog voor H?",
      "3": "Dat is het aantal H aan één methylgroep. De vraag gaat over het ring-C-atoom."
     },
     "hint": "Tel de bindingen van dat ene C-atoom en vul aan tot 4.",
     "hz": "wl|9|1",
     "antwH": 2940931738
    },
    {
     "tekst": "Bewijsstuk C — de jury heeft vijf stoffen op haar leitjes geschreven:",
     "formule": "ethylethanoaat · butanal · methylpropanoaat · butaan-1-ol · methylpropaanzuur",
     "vraag": "Hoeveel van deze stoffen zijn isomeren van butaanzuur?",
     "hints": {
      "2": "Vergelijk de molecuulformules. Esters en carbonzuren kunnen isomeren van elkaar zijn.",
      "4": "Controleer het aantal O-atomen.",
      "5": "Controleer het aantal O-atomen."
     },
     "hint": "Geef van butaanzuur en van elke stof de molecuulformule en vergelijk.",
     "hz": "wl|9|2",
     "antwH": 1062003178
    },
    {
     "tekst": "Bewijsstuk D — gevonden in de zak van de Boer (zonder H-atomen):",
     "structuur": {
      "atomen": [
       "C",
       "C",
       "C",
       "C",
       "C"
      ],
      "bindingen": [
       1,
       2,
       1,
       1
      ],
      "takken": [
       {
        "bij": 2,
        "n": 1,
        "r": -1
       }
      ]
     },
     "formule": "",
     "vraag": "Geef de naam. Welk plaatsnummer heeft de dubbele binding?",
     "hints": {
      "3": "Nummer vanaf de kant die het dichtst bij de dubbele binding zit.",
      "4": "Nummer vanaf de kant die het dichtst bij de dubbele binding zit."
     },
     "hint": "De dubbele binding krijgt een zo laag mogelijk plaatsnummer — die gaat vóór de methylgroep.",
     "hz": "wl|9|3",
     "antwH": 3249896786
    }
   ],
   "ster": [
    {
     "tekst": "De Koningin eist nog één laatste bewijs:",
     "formule": "C₂H₄O₂ — carbonzuren en esters",
     "vraag": "Hoeveel stoffen met deze formule zijn een carbonzuur of een ester?",
     "hint": "Een carbonzuur met 2 C-atomen, en een ester waarvan zuur-deel + alkanol-deel samen 2 C-atomen hebben.",
     "antw": "2",
     "intro": "Op de troon van de Koningin glinstert een gouden slotje. Het is maar voor heel weinig mensen te openen."
    }
   ],
   "na": {
    "plaat": "wonderland/platen/alice42a.gif",
    "tekst": [
     "“Eerst de straf — dan pas het vonnis!” krijst de Koningin.",
     "“Onzin!” zegt Alice luid. Ze groeit, en groeit, tot ze hoger is dan de rechtersstoel. “Wie maalt er om jullie? Jullie zijn niets anders dan een pak kaarten!”",
     "En de hele stapel kaarten vliegt op en dwarrelt op haar neer…",
     "Alice opent haar ogen. Ze ligt aan de oever van de rivier, met haar hoofd in de schoot van haar zus, die zachtjes wat dode bladeren van haar gezicht veegt. “Wat een vreemde droom,” fluistert Alice.",
     "Maar toen ze naar huis liep, rook ze appeltaart. En ze wist precies welke ester dat was."
    ]
   },
   "geheimIntro": "Op de troon van de Koningin glinstert een gouden slotje. Het is maar voor heel weinig mensen te openen.",
   "kluisIntro": "Onder de rechterstafel staat een schatkist met vier draaischijven. Wie hem opent, krijgt een edelsteen. Werk in je schrift. Als je alle getallen hebt ingevuld, zie je per getal of het klopt."
  }
 ]
};
