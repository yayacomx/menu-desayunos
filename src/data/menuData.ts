export type DietaryTag = "vegetariano" | "vegano" | "picosito";

export type CategoryKey = "entradas" | "platillos" | "bebidas";

export interface MenuItem {
  name: string;
  price: string;
  desc: string;
  tags?: DietaryTag[];
  extras?: string[];
  tip?: string;
  img?: string;
}

export interface MenuSection {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
}

export interface MenuCategory {
  label: string;
  shortLabel: string;
  sections: MenuSection[];
}

export const HERO_IMAGE = "/assets/aistudio/image_1_154b567d.png";

export const ACTION_LINKS = {
  reservar: "https://reservas.yayaco.mx",
  pedir: "https://pedidos.yayaco.mx",
  resena: "https://g.page/r/CZvg6TgN7wY6EBM/review",
};

export const TAG_META: Record<DietaryTag, { label: string; colorClass: string; activeBg: string }> = {
  vegetariano: {
    label: "Vegetariano",
    colorClass: "text-dietary-veg",
    activeBg: "bg-dietary-veg text-white border-dietary-veg",
  },
  vegano: {
    label: "Vegano",
    colorClass: "text-dietary-vegan",
    activeBg: "bg-dietary-vegan text-white border-dietary-vegan",
  },
  picosito: {
    label: "Picosito",
    colorClass: "text-dietary-spicy",
    activeBg: "bg-dietary-spicy text-white border-dietary-spicy",
  },
};

export const SCHEDULE_INFO = {
  weekdays: "Lunes a Sábado: 7:30 a 15:00 hrs",
  sunday: "Domingo: 8:30 a 14:30 hrs",
  summary: "Lunes a Sábado 7:30 a 15:00 hrs · Domingo 8:30 a 14:30 hrs",
  tagline: "Eat Good, Feel Good",
  website: "www.yayaco.mx",
  instagram: "@yayacomx",
};

export const MENU_DATA: Record<CategoryKey, MenuCategory> = {
  "entradas": {
    "label": "Entradas",
    "sections": [
      {
        "id": "pan-dulce",
        "title": "Pan dulce",
        "items": [
          {
            "name": "Panqué o pan de la casa",
            "price": "$25",
            "desc": "Horneado artesanalmente en casa.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Pan de elote",
            "price": "$42",
            "desc": "Receta tradicional de elote tierno.",
            "tags": [
              "vegetariano"
            ]
          }
        ]
      },
      {
        "id": "dulces",
        "title": "Dulces",
        "items": [
          {
            "name": "Chunky Monkey",
            "price": "$69",
            "desc": "Pieza de bagel de centeno untado con crema de cacahuate, rebanadas de plátano, fresas y un toque de nuez y miel.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Dulcinea",
            "price": "$69",
            "desc": "Pieza de bagel de centeno, requesón, fresa, plátano y mermelada de temporada.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Bowl de fruta",
            "price": "$79",
            "desc": "Fruta de temporada con topping de camote horneado dulce. Acompañado de yogurt con espirulina y granola casera.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Bowl de avena",
            "price": "$69",
            "desc": "Avena con mezcla de leche y superfoods. Topping de fruta de temporada, endulzado con miel, toque de canela y vainilla.",
            "tags": [
              "vegetariano"
            ],
            "extras": [
              "Matcha +$15",
              "Leche dorada +$10"
            ]
          },
          {
            "name": "Pudín de chía",
            "price": "$72",
            "desc": "Capas de granola casera, fruta de temporada y pudín de chía hecho a base de leche de soya, vainilla y endulzado con miel.",
            "tags": [
              "vegetariano"
            ]
          }
        ]
      },
      {
        "id": "salados",
        "title": "Salados",
        "items": [
          {
            "name": "Hummus",
            "price": "$109",
            "desc": "Hummus de garbanzo acompañado con pan pita.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          }
        ]
      }
    ],
    "shortLabel": "Entradas"
  },
  "platillos": {
    "label": "Platillos fuertes",
    "sections": [
      {
        "id": "focaccias-tortas",
        "title": "Focaccias & Tortas",
        "items": [
          {
            "name": "Focaccia Mediterránea",
            "price": "$199",
            "desc": "Focaccia artesanal ligeramente tostada con espinaca baby, caprese de jitomate y albahaca, jamón serrano, mozzarella suave y parmesano."
          },
          {
            "name": "Torta de panela",
            "price": "$129",
            "desc": "Mayonesa de ajo, cama de espinacas, aguacate, cebolla morada y rebanadas de panela fresca.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Torta albañil",
            "price": "$132",
            "desc": "Mayonesa de chipotle, dos huevos revueltos de libre pastoreo con chorizo, queso gouda y cebolla.",
            "tags": [
              "picosito"
            ]
          },
          {
            "name": "Torta de lomo adobado",
            "price": "$132",
            "desc": "Mayonesa de ajo, lomo adobado, cebolla desflemada y rebanadas de aguacate.",
            "extras": [
              "+ Queso cheddar $25"
            ]
          }
        ]
      },
      {
        "id": "sandwiches",
        "title": "Sándwiches",
        "note": "Nuestros sándwiches están hechos sobre un delicioso pan de 6 granos y masa madre.",
        "items": [
          {
            "name": "Sándwich mozzarella",
            "price": "$159",
            "desc": "Pan tipo campesino, pesto, queso mozzarella, pasta caprese y vegetales horneados (tomate, pimiento y un toque de albahaca).",
            "tags": [
              "vegetariano"
            ],
            "img": "/assets/aistudio/image_2_307ae3f7.png"
          },
          {
            "name": "Sándwich de pavo",
            "price": "$185",
            "desc": "Pechuga de pavo horneada, pera al chai, mayonesa de chipotle y queso brie.",
            "tags": [
              "picosito"
            ]
          },
          {
            "name": "Sándwich el Rey",
            "price": "$199",
            "desc": "Mayonesa dijon, Roast Beef, queso gouda y mermelada de cebolla."
          },
          {
            "name": "Sándwich Hindú",
            "price": "$159",
            "desc": "Mayonesa de ajo, ensalada de pollo al curry (manzana, pasas, almendras, jengibre y zanahoria) y queso gouda."
          },
          {
            "name": "Sándwich de pechuga de pollo",
            "price": "$172",
            "desc": "Pechuga de pollo horneada al paprika, guacamole, verduras salteadas, mayonesa de ajo y queso gouda."
          }
        ]
      },
      {
        "id": "bagels-hamburguesas",
        "title": "Bagels y hamburguesas",
        "items": [
          {
            "name": "Bagel de atún",
            "price": "$159",
            "desc": "Mayonesa de ajo, guacamole, atún poke (aderezo sriracha casero, col morada, cebolla, ajonjolí, semilla de calabaza y otros granos) sobre bagel de centeno.",
            "tags": [
              "picosito"
            ]
          },
          {
            "name": "Bagel de huevo",
            "price": "$162",
            "desc": "Mayonesa de chipotle, huevo revuelto con chorizo, queso cheddar y aguacate sobre bagel de centeno.",
            "tags": [
              "picosito"
            ]
          },
          {
            "name": "Hamburguesa de Top Sirloin",
            "price": "$194",
            "desc": "Carne hecha en Yayaco! aderezada con mayonesa de ajo, cebolla caramelizada y queso cheddar en pan brioche.",
            "tip": "Pídela con lechuga en lugar de pan."
          }
        ]
      },
      {
        "id": "toasts",
        "title": "Toasts",
        "note": "Nuestros toasts son servidos sobre una pieza de pan integral tipo campesino.",
        "items": [
          {
            "name": "Avocado Toast",
            "price": "$127",
            "desc": "Mayonesa de ajo, guacamole, ensalada de huevo (apio, cebolla, huevo cocido y mayonesa de ajo), almendras tostadas y aceite de oliva.",
            "tags": [
              "vegetariano"
            ],
            "img": "/assets/aistudio/image_3_c675f47d.png"
          },
          {
            "name": "Salmón Toast",
            "price": "$162",
            "desc": "Ensalada de salmón fresco con mayonesa sriracha y rebanadas de aguacate.",
            "tags": [
              "picosito"
            ]
          },
          {
            "name": "Yayaco! Toast",
            "price": "$119",
            "desc": "Huevo revuelto de libre pastoreo con avena y espinacas guisados en aceite de coco sobre toast untado de requesón.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Toast de hummus",
            "price": "$109",
            "desc": "Hummus de garbanzo, tomate cherry horneado, queso de cabra espolvoreado y paprika sobre pan integral campesino.",
            "tags": [
              "vegetariano"
            ]
          }
        ]
      },
      {
        "id": "platos-dulces",
        "title": "Platos dulces",
        "items": [
          {
            "name": "Waffle Yayaco!",
            "price": "$119",
            "desc": "Hecho a base de harina de almendra, coco y avena. Topping de plátano, fresa, nuez y Nutella de macadamia.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Pan francés",
            "price": "$129",
            "desc": "Hecho a base de panqué de plátano, decorado con compota de manzana, requesón dulce, fresa, plátano y miel.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Nutella toast",
            "price": "$85",
            "desc": "Nutella Yayaco!, plátano, fresas, nuez y miel sobre pan integral campesino.",
            "tags": [
              "vegetariano"
            ]
          }
        ]
      },
      {
        "id": "ensaladas",
        "title": "Ensaladas",
        "items": [
          {
            "name": "Ensalada César",
            "price": "$149",
            "desc": "Mix de lechuga, betabel, zanahoria, col morada, queso parmesano y pollo a las finas hierbas con aderezo césar de yogurt griego."
          },
          {
            "name": "Ensalada Yayaco",
            "price": "$175",
            "desc": "Mix de lechuga, pimiento, manzana roja, pepino, zanahoria, cebolla morada, aceituna y atún fresco sellado (120g) con vinagreta pimienta-limón y miel."
          }
        ]
      },
      {
        "id": "chilaquiles",
        "title": "Chilaquiles",
        "note": "Base de frijoles refritos, totopo de maíz y salsa roja o verde. Crema de rancho, queso seco y cebolla. Acompañado de pan integral campesino.",
        "items": [
          {
            "name": "Chilaquiles rojos",
            "price": "$113",
            "desc": "Totopos crujientes en salsa roja casera.",
            "tags": [
              "vegetariano",
              "picosito"
            ],
            "extras": [
              "+ Huevo al gusto $10",
              "+ Pechuga de pollo horneada (100g) $50"
            ]
          },
          {
            "name": "Chilaquiles verdes",
            "price": "$113",
            "desc": "Totopos crujientes en salsa verde casera.",
            "tags": [
              "vegetariano",
              "picosito"
            ],
            "extras": [
              "+ Huevo al gusto $10",
              "+ Pechuga de pollo horneada (100g) $50"
            ]
          },
          {
            "name": "Chilaquiles el Rey",
            "price": "$199",
            "desc": "Los chilaquiles Yayaco! más 100g de nuestro Roast Beef hecho en casa.",
            "tags": [
              "picosito"
            ]
          },
          {
            "name": "Chilaquiles y huevo con chorizo",
            "price": "$139",
            "desc": "Porción de chilaquiles Yayaco! acompañada de huevo revuelto con chorizo casero.",
            "tags": [
              "picosito"
            ]
          }
        ]
      },
      {
        "id": "bowls-salados",
        "title": "Bowls salados",
        "items": [
          {
            "name": "Bowl de salmón",
            "price": "$265",
            "desc": "Arroz integral, verduras encurtidas (pepino y zanahoria), aguacate, col morada, germen de alfalfa y salmón horneado en salsa agridulce.",
            "img": "/assets/aistudio/image_4_b013c79f.png"
          },
          {
            "name": "Bowl de atún",
            "price": "$215",
            "desc": "Arroz integral, piña, pepino, edamames, rábano, aguacate y atún marinado en aderezo de tahini y cilantro."
          }
        ]
      },
      {
        "id": "bowls-dulces",
        "title": "Bowls dulces",
        "items": [
          {
            "name": "Acai bowl (480 ml)",
            "price": "$99",
            "desc": "Acai orgánico, fresas, plátano, leche de coco, miel y vainilla. Con topping de frutas y granola casera.",
            "tags": [
              "vegetariano"
            ],
            "img": "/assets/aistudio/image_5_de43a95b.png"
          },
          {
            "name": "Cacao Bowl (480 ml)",
            "price": "$99",
            "desc": "Plátano, cacao, crema de cacahuate, dátil, granola y leche de coco. Topping de hemp, cacahuate, cacao nibs, fresa y plátano.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          }
        ]
      },
      {
        "id": "wraps-burritos",
        "title": "Wraps y burritos",
        "note": "Los wraps y burritos se elaboran con tortilla de harina integral.",
        "items": [
          {
            "name": "Rollos vietnamita",
            "price": "$147",
            "desc": "Ensalada de pollo al curry (manzana, pasas, almendras, jengibre y zanahoria) y lechuga enrollados en hoja de arroz con dip hindú.",
            "img": "/assets/aistudio/image_6_2fafe505.png"
          },
          {
            "name": "Burrito mediterráneo",
            "price": "$149",
            "desc": "Hummus, vegetales mediterráneos (berenjena, pimientos, aceitunas y hongos), lechuga y queso de cabra acompañado de tzatziki.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Burrito surfo",
            "price": "$137",
            "desc": "Papa, chorizo casero, dos huevos de libre pastoreo, frijoles refritos, pico de gallo y queso cheddar."
          },
          {
            "name": "Wrap de pollo",
            "price": "$142",
            "desc": "Pollo a las finas hierbas, pepino, elote dulce, pimiento, queso gouda y aderezo de cilantro."
          }
        ]
      },
      {
        "id": "huevos",
        "title": "Huevos",
        "note": "Pídelos con claras de huevo por $20 pesos y le agregamos un huevo.",
        "items": [
          {
            "name": "Omelette de requesón y rajas",
            "price": "$120",
            "desc": "Chile poblano, elote dulce y cebolla morada. Bañado con una salsa cremosa.",
            "tags": [
              "vegetariano"
            ],
            "img": "/assets/aistudio/image_7_11cda69b.png"
          },
          {
            "name": "Omelette de champiñones, panela y salsa poblana",
            "price": "$132",
            "desc": "Champiñones, espinaca y cebolla morada en el interior. Sobre el omelette panela asada y salsa de chile poblano.",
            "tags": [
              "vegetariano",
              "picosito"
            ]
          },
          {
            "name": "Omelette de queso",
            "price": "$135",
            "desc": "Queso de cabra, pesto, pimiento, tomate cherry con topping de aguacate.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Huevos rancheros",
            "price": "$132",
            "desc": "Tres huevos estrellados sobre cama de nopal, salsa roja martajada, germen de alfalfa y totopos de tortilla de nopal.",
            "tags": [
              "vegetariano",
              "picosito"
            ]
          },
          {
            "name": "Huevo con chorizo",
            "price": "$119",
            "desc": "Revueltos con chorizo hecho en casa."
          },
          {
            "name": "Huevos a la mexicana",
            "price": "$112",
            "desc": "Revueltos con jitomate y cebolla.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Huevo con ejote",
            "price": "$112",
            "desc": "Revueltos con ejotes cocidos.",
            "tags": [
              "vegetariano"
            ]
          }
        ]
      }
    ],
    "shortLabel": "Platillos"
  },
  "bebidas": {
    "label": "Bebidas",
    "sections": [
      {
        "id": "jugos-prensados",
        "title": "Jugos prensados en frío",
        "note": "Extraídos mediante prensa hidráulica sin calor y refrigerados al momento para conservar mejor los nutrientes.",
        "items": [
          {
            "name": "Dr. Detox",
            "price": "$52 / $73",
            "desc": "Pepino, piña, espinaca, apio, jengibre y jugo de limón.",
            "tags": [
              "vegano",
              "vegetariano"
            ],
            "extras": [
              "Chico (275 ml): $52",
              "Grande (460 ml): $73"
            ]
          },
          {
            "name": "Amoroso",
            "price": "$52 / $73",
            "desc": "Pepino, betabel, toronja y manzana.",
            "tags": [
              "vegano",
              "vegetariano"
            ],
            "extras": [
              "Chico (275 ml): $52",
              "Grande (460 ml): $73"
            ],
            "img": "/assets/aistudio/DSC09764_39867c53.jpg"
          },
          {
            "name": "Radiante",
            "price": "$52 / $73",
            "desc": "Zanahoria, naranja, jengibre y cúrcuma.",
            "tags": [
              "vegano",
              "vegetariano"
            ],
            "extras": [
              "Chico (275 ml): $52",
              "Grande (460 ml): $73"
            ]
          }
        ]
      },
      {
        "id": "licuados-jugos",
        "title": "Licuados y jugos con fibra",
        "items": [
          {
            "name": "Orange Sunset",
            "price": "$79",
            "desc": "Jugo de naranja, fresa y piña.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          },
          {
            "name": "Super verde",
            "price": "$69",
            "desc": "Espinaca, manzana verde, eneldo, sábila, pepino, nopal y brócoli a base de agua natural.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          },
          {
            "name": "Fresano",
            "price": "$69",
            "desc": "Plátano, fresa y jugo de naranja.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          },
          {
            "name": "Filipino",
            "price": "$69",
            "desc": "Mango, piña, yogurt natural y miel de abeja.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Banana",
            "price": "$69",
            "desc": "Plátano, crema de cacahuate, avena, dátiles y leche de coco.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          },
          {
            "name": "Fresita",
            "price": "$69",
            "desc": "Fresa, avena, dátiles y leche de coco.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          },
          {
            "name": "Chocomilk",
            "price": "$59",
            "desc": "Leche entera, cacao en polvo, canela, extracto de vainilla y azúcar mascabado.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Jugo de naranja",
            "price": "$49 / $69",
            "desc": "Recién exprimido.",
            "tags": [
              "vegano",
              "vegetariano"
            ],
            "extras": [
              "Chico (275 ml): $49",
              "Grande (460 ml): $69"
            ]
          },
          {
            "name": "Jugo de toronja",
            "price": "$55 / $79",
            "desc": "Recién exprimido.",
            "tags": [
              "vegano",
              "vegetariano"
            ],
            "extras": [
              "Chico (275 ml): $55",
              "Grande (460 ml): $79"
            ]
          },
          {
            "name": "Jugo de zanahoria",
            "price": "$39 / $55",
            "desc": "Fresco del día.",
            "tags": [
              "vegano",
              "vegetariano"
            ],
            "extras": [
              "Chico (275 ml): $39",
              "Grande (460 ml): $55"
            ]
          },
          {
            "name": "Jugo mediado",
            "price": "$69",
            "desc": "Grande (460 ml).",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          }
        ]
      },
      {
        "id": "cafe-infusiones",
        "title": "Café e infusiones",
        "note": "Orgullosamente servimos café de Arábica Colimota, nuestros aliados locales de tostado fresco.",
        "items": [
          {
            "name": "Flat white",
            "price": "$59",
            "desc": "Shot de espresso y leche cremada.",
            "img": "/assets/aistudio/DSC09686_75adbd08.jpg"
          },
          {
            "name": "Capuccino",
            "price": "$59",
            "desc": "Shot de espresso, leche espumada con un toque de canela y cocoa."
          },
          {
            "name": "Café Costero",
            "price": "$65",
            "desc": "Shot de espresso, leche de coco, aceite de coco y piloncillo.",
            "tags": [
              "vegano"
            ]
          },
          {
            "name": "Café de olla",
            "price": "$59",
            "desc": "Grano de especialidad preparado con piloncillo, canela y un toque cítrico natural.",
            "tags": [
              "vegano"
            ]
          },
          {
            "name": "Café americano de espresso (Refill)",
            "price": "$52",
            "desc": "Espresso de grano colimota con agua caliente.",
            "tags": [
              "vegano"
            ]
          },
          {
            "name": "Café descafeinado",
            "price": "$52",
            "desc": "Preparado al momento.",
            "tags": [
              "vegano"
            ]
          },
          {
            "name": "Espresso / Espresso doble",
            "price": "$34 / $39",
            "desc": "Extracción pura de Arábica Colimota.",
            "tags": [
              "vegano"
            ],
            "extras": [
              "Cortado (con cualquiera de nuestras leches) +$5"
            ]
          },
          {
            "name": "Café bulletproof",
            "price": "$59",
            "desc": "Café americano emulsionado con aceite de coco.",
            "tags": [
              "vegano"
            ]
          },
          {
            "name": "Chai latte",
            "price": "$59",
            "desc": "Mezcla chai hecha en casa emulsionada con leche y un toque de miel.",
            "extras": [
              "Conviértelo en Dirty +$6"
            ]
          },
          {
            "name": "Leche dorada",
            "price": "$59",
            "desc": "Cúrcuma, canela, jengibre molido, pimienta negra y miel emulsionada con leche."
          },
          {
            "name": "Matcha latte",
            "price": "$62",
            "desc": "Té Matcha orgánico, miel, vainilla y cardamomo emulsionados con leche."
          },
          {
            "name": "Moka",
            "price": "$65",
            "desc": "Shot de espresso, cacao orgánico en polvo, piloncillo y leche cremada a tu elección."
          },
          {
            "name": "Chocolate caliente",
            "price": "$55",
            "desc": "Cacao orgánico en polvo, vainilla, canela y piloncillo emulsionado con leche."
          },
          {
            "name": "Infusiones",
            "price": "$39 / $49",
            "desc": "Jengibre, limón y miel ($49) · Canela y jengibre ($49) · Hierbabuena ($39) · Té verde ($39) · Té negro ($39).",
            "tags": [
              "vegano"
            ]
          }
        ]
      },
      {
        "id": "shots",
        "title": "Shots (50 ml)",
        "note": "Inicia tu desayuno con una carga de jengibre para fortalecer tu sistema inmunológico.",
        "items": [
          {
            "name": "Jengibre y manzana",
            "price": "$39",
            "desc": "Shot concentrado de 50 ml.",
            "tags": [
              "vegano",
              "picosito"
            ]
          },
          {
            "name": "Jengibre, naranja y cúrcuma",
            "price": "$39",
            "desc": "Shot antioxidante de 50 ml.",
            "tags": [
              "vegano",
              "picosito"
            ]
          },
          {
            "name": "Jengibre y piña",
            "price": "$39",
            "desc": "Shot digestivo de 50 ml.",
            "tags": [
              "vegano",
              "picosito"
            ]
          }
        ]
      },
      {
        "id": "smoothies",
        "title": "Smoothies",
        "note": "Conviértelo en Protein Shake: Habits Vainilla $75 · Habits Cacao $75.",
        "items": [
          {
            "name": "Pay de limón",
            "price": "$99",
            "desc": "Pulpa de aguacate, dátiles, espinaca, jugo y ralladura de limón, agua de coco y vainilla. Topping de almendra, hemp y coco rallado.",
            "tags": [
              "vegano",
              "vegetariano"
            ],
            "img": "/assets/aistudio/DSC07012_eca7e49c.jpg"
          },
          {
            "name": "Energético",
            "price": "$95",
            "desc": "Avena, plátano, cacao en polvo, almendras, té matcha y vainilla. Topping de granola, cacao nibs y fresa.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          },
          {
            "name": "Mr. Peanut",
            "price": "$95",
            "desc": "Plátano, dátiles, canela, crema de cacahuate, leche de coco y vainilla. Topping de fresa, coco rallado y almendra.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          },
          {
            "name": "Fresco",
            "price": "$99",
            "desc": "Blueberries, fresa, albahaca, chía, agua de coco, ralladura de limón y vainilla. Topping de fresa, limón y coco.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          },
          {
            "name": "Relajado",
            "price": "$99",
            "desc": "Durazno, fresas, coco rallado, leche de coco y ralladura de limón. Topping de fresa, coco y nuez.",
            "tags": [
              "vegano",
              "vegetariano"
            ]
          },
          {
            "name": "Mangonada",
            "price": "$115",
            "desc": "Mango, limón, sal y un ligero toque de azúcar. Topping de chamoy hecho en casa y trozos de mango, fresa y limón.",
            "tags": [
              "vegano",
              "picosito"
            ]
          }
        ]
      },
      {
        "id": "refrescantes",
        "title": "Bebidas refrescantes",
        "items": [
          {
            "name": "Kombucha",
            "price": "$69",
            "desc": "Bebida fermentada con probióticos vivos. Sabores de frutos rojos, jengibre y temporada.",
            "tags": [
              "vegano"
            ]
          },
          {
            "name": "Naranjada o Limonada",
            "price": "$49",
            "desc": "Natural o mineral, endulzada con stevia.",
            "tags": [
              "vegano"
            ]
          },
          {
            "name": "Agua del día",
            "price": "$39",
            "desc": "Pregunta por el sabor del día.",
            "tags": [
              "vegano"
            ]
          },
          {
            "name": "Agua mineral Topo Chico",
            "price": "$49",
            "desc": "Bien fría.",
            "tags": [
              "vegano"
            ]
          },
          {
            "name": "Agua natural 1 L",
            "price": "$35",
            "desc": "Botella de agua alcalina con pH de 8.",
            "tags": [
              "vegano"
            ]
          }
        ]
      },
      {
        "id": "a-tu-medida",
        "title": "Licuados a tu medida & Planes Detox",
        "items": [
          {
            "name": "Licuado a tu medida",
            "price": "$79",
            "desc": "01 Base (leche entera, deslactosada, coco, almendras, soya o jugo) · 02 2 verduras · 03 2 frutas · 04 Endulzante · 05 Grano/semilla · 06 Superfood (hemp, jengibre, cúrcuma, cacao, espirulina o maca).",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Plan Detox Fast Track (1 día)",
            "price": "$490",
            "desc": "5 jugos prensados en frío, 1 leche dorada, 1 shot de jengibre y manual de desintoxicación.",
            "tags": [
              "vegetariano"
            ]
          },
          {
            "name": "Plan Detox Determinado (2 días)",
            "price": "$850",
            "desc": "Programa completo de 2 días con jugos prensados en frío, leche dorada, shots y manual.",
            "tags": [
              "vegetariano"
            ]
          }
        ]
      }
    ],
    "shortLabel": "Bebidas"
  }
};
