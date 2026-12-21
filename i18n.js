/* English / Spanish. The pages are written in English; this swaps every visible string (and the alt text, labels and
   the tab title) for its Spanish version when the visitor picks ES, and puts the English back when they pick EN.
   The choice is kept in localStorage. Lines that other scripts rewrite (the open-now line, the drawer label) are
   caught by a MutationObserver and translated again. Article headlines and outlet names stay as published. */

const ES = {
  // nav, buttons, common
  'Skip to content': 'Saltar al contenido',
  'Maps': 'Mapa',
  'Food and drink': 'Comida y bebida',
  'Story': 'Historia',
  'FAQ': 'Preguntas',
  'Visit': 'Visítanos',
  'Call us': 'Llámanos',
  'Order pickup': 'Pedir para llevar',
  // the header link reads "Order" on desktop, "Order pickup" in the phone menu
  'Order': 'Pedir',
  'pickup': 'para llevar',
  'Book a table': 'Reservar mesa',
  'Full menu': 'Menú completo',
  'Get directions': 'Cómo llegar',
  'View more': 'Ver más',
  'View fewer': 'Ver menos',
  'House favorite': 'Favorito de la casa',
  'Open': 'Abierto',

  // hero
  'Fresh Mariscos': 'Mariscos frescos',
  'Fire Tacos': 'Tacos de fuego',
  'Cold Micheladas': 'Micheladas heladas',
  'Fresh Ceviche, Aguachiles, Fish Tacos, Steak Tacos, Burgers & Full Bar on Portland St.':
    'Ceviche fresco, aguachiles, tacos de pescado, tacos de res, hamburguesas y bar completo en Portland St.',

  // story, press
  'From a tailgate to Central Phoenix': 'De la caja de una troca al centro de Phoenix',
  'In 2020 Jose “Pony” Flores and Analiz Gonzalez sold michelada mix and ceviche off their truck’s tailgate. A food truck followed, then a Goodyear counter in 2024. Portland Street opened on April 30, 2026, with table service, a full bar and an ocean-blue room.':
    'En 2020, José “Pony” Flores y Analiz González vendían preparado para micheladas y ceviche desde la caja de su troca. Después vino un food truck y, en 2024, un local en Goodyear. Portland Street abrió el 30 de abril de 2026, con servicio a la mesa, bar completo y un salón azul océano.',
  'In the news': 'En las noticias',
  'Phoenix food writers and ABC15 on the tailgate, the Goodyear counter and the new bar on Portland Street.':
    'Periodistas gastronómicos de Phoenix y ABC15 sobre la troca, el local de Goodyear y el nuevo bar en Portland Street.',

  // bands
  'Del mar': 'Del mar',
  'Seafood for the whole table': 'Mariscos para toda la mesa',
  'Reserve': 'Reserva',
  "Book a table for PoNy's Bar & Grill": 'Reserva tu mesa en PoNy’s Bar & Grill',
  'Book a table for PoNy’s Bar & Grill': 'Reserva tu mesa en PoNy’s Bar & Grill',
  'Open until midnight on Friday and Saturday. Ask for the patio or the private room in your booking; for a big group, call (602) 633-6666.':
    'Abierto hasta la medianoche viernes y sábado. Pide el patio o el salón privado en tu reservación; para grupos grandes, llama al (602) 633-6666.',
  'Book a table on OpenTable': 'Reserva en OpenTable',
  'Questions before you come': 'Preguntas antes de venir',
  'Open until midnight on Friday and Saturday.': 'Abierto hasta la medianoche viernes y sábado.',

  // menu block on home
  'Aguachile verde': 'Aguachile verde',
  'Shrimp empanadas': 'Empanadas de camarón',
  'Shrimp empanadas (3)': 'Empanadas de camarón (3)',
  'F Around and Find Out steak tacos': 'Tacos de res F Around and Find Out',
  'F Around and Find Out steak tacos (3)': 'Tacos de res F Around and Find Out (3)',
  'Aguachile tasajo steak': 'Aguachile de tasajo',
  'Menu and prices': 'Menú y precios',
  'Most plates $10 to $45: ceviches, aguachiles, tacos and seafood towers, made to order.':
    'La mayoría de los platillos de $10 a $45: ceviches, aguachiles, tacos y torres de mariscos, hechos al momento.',
  'Tacos, four kinds': 'Tacos, cuatro tipos',
  'See the full menu': 'Ver el menú completo',
  'Craft Cocktails': 'Coctelería de autor',
  "PoNy's began in 2020 with its own michelada mix. The house classic is made with Pacifico. There are fruit micheladas too, and the full bar makes cocktails.":
    'PoNy’s empezó en 2020 con su propio preparado para micheladas. La clásica de la casa lleva Pacifico. También hay micheladas de fruta, y el bar completo prepara cócteles.',
  'House classic, Pacifico': 'Clásica de la casa, Pacifico',
  'Mango michelada': 'Michelada de mango',
  'Mango, non-alcoholic': 'Mango, sin alcohol',
  'See the drinks': 'Ver las bebidas',

  // walls
  'Read the walls': 'Lee las paredes',

  // visit
  'Come by': 'Ven a visitarnos',
  'Our PHX Bar & Grill': 'Nuestro bar y parrilla en PHX',
  'Opening hours': 'Horario',
  'Sunday to Wednesday': 'Domingo a miércoles',
  'Thursday': 'Jueves',
  'Friday and Saturday': 'Viernes y sábado',
  'Park in the public lot at Central Avenue and Portland Street. The restaurant is wheelchair accessible. For a big group or anything else, call':
    'Estaciónate en el estacionamiento público de Central Avenue y Portland Street. El restaurante es accesible en silla de ruedas. Para grupos grandes o cualquier otra cosa, llama al',
  'Call (602) 633-6666': 'Llama al (602) 633-6666',
  "Follow PoNy's": 'Sigue a PoNy’s',
  'Open every day from 11 a.m.': 'Abierto todos los días desde las 11 a. m.',

  // footer
  'Mexican seafood, micheladas and a full bar on West Portland Street, Downtown Phoenix. Also in':
    'Mariscos mexicanos, micheladas y bar completo en West Portland Street, en el centro de Phoenix. También en',
  'and at': 'y en',
  'Micheladas': 'Micheladas',
  'Order pickup on Toast': 'Pedir para llevar en Toast',
  'Hours and parking': 'Horario y estacionamiento',
  'Directions': 'Cómo llegar',
  'The place': 'El lugar',
  'Our story': 'Nuestra historia',
  'Open in Google Maps': 'Abrir en Google Maps',
  'Night photographs by Jose Pacheco': 'Fotografías nocturnas de José Pacheco',
  'Photographs by Jose Pacheco': 'Fotografías de José Pacheco',
  'Website by': 'Sitio web de',
  'Galvez & Partners Marketing and Advertising': 'Galvez & Partners Marketing and Advertising',

  // menu page
  'Most plates $10 to $45, micheladas $9 to $11, cocktails $13 to $22. Vegan options on request.':
    'La mayoría de los platillos de $10 a $45, micheladas de $9 a $11, cócteles de $13 a $22. Opciones veganas a petición.',
  'Ceviches, aguachiles and seafood': 'Ceviches, aguachiles y mariscos',
  'Shrimp, tuna and langostinos, with tostadas.': 'Camarón, atún y langostinos, con tostadas.',
  'Ceviche plate': 'Plato de ceviche',
  'Ceviche trio flight': 'Trío de ceviches',
  'Sinaloan shrimp three ways: red tomato-lime, yellow mango-habanero, green serrano-lime':
    'Camarón estilo Sinaloa de tres formas: rojo de tomate y limón, amarillo de mango y habanero, verde de serrano y limón',
  'Verde, with shrimp, tostadas and chipotle mayo': 'Verde, con camarón, tostadas y mayonesa de chipotle',
  'Tuna aguachile': 'Aguachile de atún',
  'Spicy coctel VIP': 'Coctel VIP picante',
  'Specialties': 'Especialidades',
  'A seafood tower': 'Una torre de mariscos',
  'Hanger steak, cucumber, red onion, avocado': 'Arrachera, pepino, cebolla morada, aguacate',
  "Pony's San Pedro style fajitas": 'Fajitas estilo San Pedro de Pony',
  'Tacos, burgers and plates': 'Tacos, hamburguesas y platillos',
  'From the grill and the fryer, with kids plates at $8.': 'De la parrilla y la freidora, con platillos para niños a $8.',
  'Appetizers': 'Entradas',
  'Guacamole and chips': 'Guacamole con totopos',
  'Chicken nachos': 'Nachos de pollo',
  'Southwestern chicken egg rolls': 'Rollos de pollo estilo suroeste',
  'Battered cauliflower': 'Coliflor capeada',
  'Fried pickle spears': 'Pepinillos fritos',
  'Onion rings': 'Aros de cebolla',
  'Baja style': 'Estilo Baja',
  'Beer-battered mahi mahi or shrimp, cabbage, pico, two cremas': 'Mahi mahi o camarón capeado en cerveza, col, pico y dos cremas',
  "Pony's F Around and Find Out steak tacos (3)": 'Tacos de res F Around and Find Out de Pony (3)',
  'Chicken tacos (3)': 'Tacos de pollo (3)',
  'Gobernador tacos (2)': 'Tacos gobernador (2)',
  'Smoked marlin fish tacos (2)': 'Tacos de marlín ahumado (2)',
  'Burgers': 'Hamburguesas',
  "PoNy's style burger": 'Hamburguesa estilo PoNy’s',
  'FEZ inspired burger': 'Hamburguesa inspirada en FEZ',
  'BBQ sauce, crispy onions, feta, aioli, greens': 'Salsa BBQ, cebolla crujiente, feta, alioli y hojas verdes',
  'Baja shrimp burger': 'Hamburguesa de camarón estilo Baja',
  'Chicken sandwich': 'Sándwich de pollo',
  'Portobello burger': 'Hamburguesa de portobello',
  'Loaded fries': 'Papas cargadas',
  'Baja shrimp fries': 'Papas con camarón estilo Baja',
  'Hot lemon-pepper fries': 'Papas picantes de limón y pimienta',
  'Wings and boneless': 'Alitas y boneless',
  'Wings (5)': 'Alitas (5)',
  'Nine flavors, house aguachile negro among them': 'Nueve sabores, entre ellos el aguachile negro de la casa',
  'Kids': 'Niños',
  'Mozzarella sticks and fries': 'Palitos de mozzarella con papas',
  'Chicken bites and fries': 'Bocaditos de pollo con papas',
  'Dessert': 'Postre',
  'Churros and ice cream': 'Churros con helado',
  'Side salad': 'Ensalada chica',
  'Fries': 'Papas fritas',
  'Avocado': 'Aguacate',
  'Side of rice': 'Orden de arroz',
  '5 tostadas': '5 tostadas',
  'Chips and salsa': 'Totopos con salsa',
  'Extra shrimp, octopus, scallops or grilled chicken': 'Camarón, pulpo, callo de hacha o pollo a la parrilla extra',
  '$6 each': '$6 c/u',
  'Micheladas, cocktails and beer': 'Micheladas, cócteles y cerveza',
  "Draft beer, among it Sana Sana Cerveceria's Clara lager, which we poured on tap first; wine, tequila and mezcal by the pour.":
    'Cerveza de barril, entre ella la lager Clara de Sana Sana Cervecería, la primera que servimos; vino, tequila y mezcal por copa.',
  'More non-alcoholic flavors at the bar.': 'Más sabores sin alcohol en el bar.',
  'One of five flavors: chamoy-Tajín rim, Modelo on top, your choice of draft':
    'Uno de cinco sabores: escarchado de chamoy y Tajín, Modelo encima o la cerveza de barril que elijas',
  'Non-alcoholic mango': 'Mango sin alcohol',
  'Non-alcoholic passionfruit': 'Maracuyá sin alcohol',
  'Signature cocktails': 'Cócteles de autor',
  'Classics': 'Clásicos',
  'Classic, mango, passionfruit, coconut or strawberry': 'Clásica, mango, maracuyá, coco o fresa',
  'House shots': 'Shots de la casa',
  "Make any beer a michelada, +$4.": "Cualquier cerveza en michelada, +$4.",
  "Virgin micheladas": "Micheladas vírgenes",
  "Passionfruit": "Maracuyá",
  "Strawberry": "Fresa",
  "Hibiscus": "Jamaica",
  "Peach": "Durazno",
  "Specialty shots": "Shots especiales",
  "Sweet, fruity, refreshing": "Dulce, frutal, refrescante",
  "Spicy, sweet, sour": "Picante, dulce, ácido",
  "Sweet, sour, refreshing": "Dulce, ácido, refrescante",
  "Sweet, fruity, sour": "Dulce, frutal, ácido",
  "Mexican Candy": "Dulce mexicano",
  "Green Tea": "Té verde",
  "Seltzers and N/A beer": "Seltzers y cerveza sin alcohol",
  "Bacatam hibiscus or tamarind": "Bacatam de jamaica o tamarindo",
  "NÜTRL peach, watermelon or pineapple": "NÜTRL de durazno, sandía o piña",
  "No substitutions on cocktails.": "No hacemos cambios en los cócteles.",
  "Real del Valle tequila, grapefruit and pomegranate ponche, agave, lime. Our Paloma, carbonated in house": "Tequila Real del Valle, ponche de toronja y granada, agave, limón. Nuestra Paloma, gasificada en casa",
  "Codorníu Cava, rose petal, Cocchi Rosa, bergamot, strawberry oleo, lemon": "Cava Codorníu, pétalo de rosa, Cocchi Rosa, bergamota, oleo de fresa, limón amarillo",
  "Fidencio Espadín mezcal, passionfruit ponche, damiana, Peychaud’s, lemon": "Mezcal Fidencio Espadín, ponche de maracuyá, damiana, Peychaud’s, limón amarillo",
  "Basil and cucumber Aguamiel bacanora, Lillet Blanc, coca leaf, cucumber ginger beer, lemon, agave": "Bacanora Aguamiel con albahaca y pepino, Lillet Blanc, hoja de coca, ginger beer de pepino, limón amarillo, agave",
  "Real del Valle tequila (mezcal +$2), orange, rhubarb bitters, blood orange, lime": "Tequila Real del Valle (mezcal +$2), naranja, bitter de ruibarbo, naranja sangría, limón",
  "Nami junmai ginjo sake, Diega yellow gin, quince, mango, lemon": "Sake Nami junmai ginjo, ginebra amarilla Diega, membrillo, mango, limón amarillo",
  "Roasted pistachio Sierra Norte Mexican whiskey, Maleza Bosque, chocolate mole bitters": "Whisky mexicano Sierra Norte con pistache tostado, Maleza Bosque, bitter de mole y chocolate",
  "Vodka, tequila or mezcal (+$2), walnut, coffee liqueur, Fair Trade Cafe cold brew, orgeat": "Vodka, tequila o mezcal (+$2), nuez, licor de café, cold brew de Fair Trade Cafe, orgeat",
  "A tribute to our Mexican pop culture roots.": "Un homenaje a nuestras raíces de la cultura pop mexicana.",
  "Don Ramón tamarind tequila, tamarind ponche, lime limoncello, hibiscus, lime": "Tequila de tamarindo Don Ramón, ponche de tamarindo, limoncello de limón, jamaica, limón",
  "Pineapple La Higuera sotol, Xila extra spicy, raspberry, honey, lemon": "Sotol La Higuera con piña, Xila extra picante, frambuesa, miel, limón amarillo",
  "Blueberry Luma Mexican vodka, guava ponche, blue spirulina, lemon": "Vodka mexicano Luma con mora azul, ponche de guayaba, espirulina azul, limón amarillo",
  "Coconut Saison rum, DeadHead rum, pineapple, coconut white chocolate": "Ron Saison con coco, ron DeadHead, piña, chocolate blanco de coco",
  "N/A cocktails": "Cócteles sin alcohol",
  "Pentire Seaward, elderflower, Lapos, lime leaf, lemon, pineapple ginger beer": "Pentire Seaward, flor de saúco, Lapos, hoja de lima, limón amarillo, ginger beer de piña",
  "Clean Co whiskey, Ghia, lime leaf, lemon": "Whisky Clean Co, Ghia, hoja de lima, limón amarillo",
  "Agara tequila, grapefruit, pink grapefruit soda, blood orange, lime": "Tequila Agara, toronja, refresco de toronja rosa, naranja sangría, limón",
  "Clean Co rum, pineapple, coconut, pineapple juice": "Ron Clean Co, piña, coco, jugo de piña",
  "Draft beer": "Cerveza de barril",
  "Bottles and cans": "Botella y lata",
  "Make it a michelada, +$4.": "Hazla michelada, +$4.",
  "32 oz: Corona Familiar, Miller High Life, Pacifico Clara, Victoria": "32 oz: Corona Familiar, Miller High Life, Pacifico Clara, Victoria",

  // FAQ page
  'Anything else:': '¿Algo más?',
  'message us on Instagram': 'escríbenos por Instagram',
  'Do you take reservations?': '¿Aceptan reservaciones?',
  'Yes, on OpenTable, for lunch and dinner every day.': 'Sí, en OpenTable, para comida y cena todos los días.',
  'Is there a patio?': '¿Tienen patio?',
  'Yes. Ask for a patio table in your OpenTable request.': 'Sí. Pide una mesa en el patio en tu solicitud de OpenTable.',
  'Can I book the private room?': '¿Puedo reservar el salón privado?',
  'Yes. Book on OpenTable and ask for the private room in your request.': 'Sí. Reserva en OpenTable y pide el salón privado en tu solicitud.',
  'Are there non-alcoholic micheladas?': '¿Hay micheladas sin alcohol?',
  "Yes. Virgin micheladas are $8: PoNy's, mango, passionfruit, strawberry, hibiscus and peach. N/A cocktails are $15.": 'Sí. Las micheladas vírgenes cuestan $8: PoNy’s, mango, maracuyá, fresa, jamaica y durazno. Los cócteles sin alcohol cuestan $15.',
  'Is it kid-friendly?': '¿Es para niños?',
  'Yes. The kids menu has mozzarella sticks or chicken bites with fries, $8 each.': 'Sí. El menú infantil tiene palitos de mozzarella o bocaditos de pollo con papas, $8 cada uno.',
  'Where do I park?': '¿Dónde me estaciono?',
  'In the public lot, on the southwest corner of Central Avenue and Portland Street.': 'En el estacionamiento público, en la esquina suroeste de Central Avenue y Portland Street.',
  'Is there happy hour, and when?': '¿Hay happy hour? ¿Cuándo?',
  'Yes, at the full bar,': 'Sí, en el bar completo,',
  'Monday to Friday from 3 to 6 p.m.': 'de lunes a viernes de 3 a 6 p. m.',
  'Can I order pickup?': '¿Puedo pedir para llevar?',
  'Yes.': 'Sí.',
  'Order pickup online': 'Haz tu pedido en línea',
  'and collect it at the bar.': 'y recógelo en el bar.',

  // alt text, labels, titles
  "PoNy's Michés, Michelada Bar and Grill": 'PoNy’s Michés, Michelada Bar and Grill',
  'Main': 'Principal',
  'Show Food and drink links': 'Mostrar enlaces de comida y bebida',
  'Sliced hanger steak in dark sauce on a plate ringed with cucumber': 'Arrachera rebanada en salsa oscura en un plato rodeado de pepino',
  'Red langostinos fanned round a cup of green sauce on a cucumber ring': 'Langostinos rojos en abanico alrededor de una salsa verde sobre un anillo de pepino',
  'An amber old fashioned over one clear ice cube': 'Un old fashioned ámbar sobre un cubo de hielo transparente',
  'The PoNy Chicc in a painted clay cup with a chile-salt rim and a dried orange wheel': 'El PoNy Chicc en una copa de barro pintada con escarchado de chile y sal y una rodaja de naranja deshidratada',
  'Call us, (602) 633-6666': 'Llámanos, (602) 633-6666',
  "PoNy's Miches on social media": 'PoNy’s Miches en redes sociales',
  'Menu': 'Menú',
  'Close menu': 'Cerrar menú',
  'A seafood platter from above: chile-rubbed langostinos, shrimp and mussels in a ring of cucumber': 'Una charola de mariscos vista desde arriba: langostinos enchilados, camarones y mejillones en un anillo de pepino',
  'Scroll to our story': 'Bajar a nuestra historia',
  'Scroll to the menu': 'Bajar al menú',
  'Previous section': 'Sección anterior',
  'Ceviches, aguachiles and mariscos, tacos and burgers from the kitchen; micheladas, cocktails and cold beer from the bar. Vegan options on request.': 'Ceviches, aguachiles y mariscos, tacos y hamburguesas de la cocina; micheladas, cócteles y cerveza fría del bar. Opciones veganas a pedido.',
  "The chicken sandwich on a brioche bun with lettuce and a roasted chile on top": "El sándwich de pollo en pan brioche con lechuga y un chile asado encima",
  "PoNy Wings (5)": "Alitas PoNy (5)",
  "PoNy Wings": "Alitas PoNy",
  'Food and drink photographs by Jose Pacheco': 'Fotografías de comida y bebida por Jose Pacheco',
  "Three bowls of ceviche on a white board with tostadas, chips and a cup of orange salsa": "Tres platos de ceviche en una tabla blanca con tostadas, totopos y una salsa naranja",
  "Aguachile negro": "Aguachile negro",
  "Aguachile negro: shrimp in a dark chile sauce over cucumber slices on a blue plate": "Aguachile negro: camarón en salsa oscura de chile sobre rodajas de pepino en un plato azul",
  "Chile-rubbed langostinos and mussels fanned round a cup of green sauce, ringed with cucumber": "Langostinos y mejillones al chile alrededor de una salsa verde, con un anillo de pepino",
  "Sliced hanger steak in dark sauce with cilantro, on a plate ringed with cucumber": "Arrachera en rebanadas con salsa oscura y cilantro, en un plato con anillo de pepino",
  "The F Around and Find Out tacos: three crisp yellow shells filled with grilled steak, with onion, cilantro and a roasted chile": "Los tacos F Around and Find Out: tres tortillas doradas con carne asada, cebolla, cilantro y un chile asado",
  "The FEZ inspired burger with melted cheddar, lettuce, tomato and red onion, with fries": "La hamburguesa FEZ con cheddar derretido, lechuga, tomate y cebolla morada, con papas",
  "PoNy's style burger topped with a roasted chile, with fries": "La hamburguesa estilo PoNy’s con un chile asado encima, con papas",
  "The Baja shrimp burger on a brioche bun with lettuce and a roasted chile on top": "La hamburguesa de camarón Baja en pan brioche con lechuga y un chile asado encima",
  "Baja shrimp fries under shrimp, pico de gallo, creamy sauces and a roasted chile": "Papas Baja con camarón, pico de gallo, salsas cremosas y un chile asado",
  "Five chile-glazed wings with celery, carrot sticks and ranch": "Cinco alitas glaseadas con chile, con apio, zanahoria y aderezo ranch",
  "The PoNy Chicc in a painted clay cup with a chile-salt rim and dried orange slices": "El PoNy Chicc en una copa de barro pintada con escarchado de chile y sal y rodajas de naranja deshidratada",
  "The Guadalupe Spritz in a tall ribbed glass with mint and a pink orchid": "El Guadalupe Spritz en un vaso alto acanalado con menta y una orquídea rosa",
  "The Ixchel in a carved tiki mug with an orchid and herbs": "El Ixchel en un tarro tiki tallado con una orquídea y hierbas",
  "The ELG Old Fashioned over one clear ice cube, topped with a pistachio crisp": "El ELG Old Fashioned sobre un cubo de hielo transparente, con un crujiente de pistache",
  "Mírala Eh! in a painted cup with a coconut crisp on crushed ice": "¡Mírala Eh! en un vaso pintado con un crujiente de coco sobre hielo frappé",
  'Our story and the news': 'Nuestra historia y las noticias',
  "Our Story and In the News: PoNy's Miches, Phoenix": 'Nuestra historia y en las noticias: PoNy’s Miches, Phoenix',
  'Next': 'Sigue',
  'Menu sections': 'Secciones del menú',
  'The crew in black shirts cutting a red ribbon on the lawn outside the restaurant, aqua balloons behind them': 'El equipo con camisas negras cortando un listón rojo en el pasto afuera del restaurante, con globos aqua detrás',
  'Downtown Phoenix at dusk from above, the light rail running down Central Avenue toward the mountains': 'El centro de Phoenix al atardecer desde arriba, con el tren ligero por Central Avenue hacia las montañas',
  'Play the ABC15 Arizona video: PoNy’s Michés expands with new downtown Phoenix location': 'Ver el video de ABC15 Arizona: PoNy’s Michés expands with new downtown Phoenix location',
  'Pony and Analiz at a table with an ABC15 Arizona reporter, in their black PoNy’s Michés shirts': 'Pony y Analiz en una mesa con una reportera de ABC15 Arizona, con sus camisas negras de PoNy’s Michés',
  'A seafood tower of shrimp, tuna and mango in chile broth, with three bowls of ceviche and a tray of tacos': 'Una torre de mariscos con camarón, atún y mango en caldo de chile, con tres platos de ceviche y una charola de tacos',
  'Friends at a table of chile shrimp platters, ceviche and guacamole bowls, chips, a michelada and an old fashioned': 'Amigos en una mesa con charolas de camarones enchilados, ceviche, guacamole, totopos, una michelada y un old fashioned',
  'Aguachile verde from above: shrimp in green chile-lime sauce inside a ring of cucumber slices': 'Aguachile verde desde arriba: camarón en salsa verde de chile y limón dentro de un anillo de pepino',
  'Three golden shrimp empanadas on a blue plate with green and white dipping sauces': 'Tres empanadas de camarón doradas en un plato azul con salsas verde y blanca',
  'The F Around and Find Out tacos: crisp yellow shells filled with grilled steak and guacamole, standing in a rack': 'Los tacos F Around and Find Out: tortillas doradas rellenas de res asada y guacamole, en una base',
  'Sliced hanger steak in red chile sauce on a plate ringed with cucumber': 'Arrachera rebanada en salsa de chile rojo en un plato rodeado de pepino',
  'Previous dish': 'Platillo anterior',
  'Next dish': 'Siguiente platillo',
  'Previous drink': 'Bebida anterior',
  'Next drink': 'Siguiente bebida',
  'Photographs of the room and its neon signs': 'Fotos del salón y sus letreros de neón',
  'The aqua neon over the burned-wood portrait wall, with Analiz and Pony standing beneath it': 'El neón aqua sobre el muro con el retrato en madera quemada, con Analiz y Pony debajo',
  'Blue neon sign on a dark wall: “PoNy’s made me do it!”': 'Letrero de neón azul en una pared oscura: “PoNy’s made me do it!”',
  'A table of seafood seen from above: chile-red prawns around green salsa, aguachile on cucumber, three bowls of ceviche, a shrimp cocktail and Baja tacos': 'Una mesa de mariscos vista desde arriba: langostinos en chile rojo alrededor de salsa verde, aguachile sobre pepino, tres tazones de ceviche, un cóctel de camarón y tacos Baja',
  'A full dining room at night under rattan pendant lights, with the jungle mural and the “Live life, don’t let life live you” neon on the back wall': 'El comedor lleno de noche bajo lámparas de ratán, con el mural de selva y el neón “Live life, don’t let life live you” en la pared del fondo',
  'La Torre del PoNy, a stacked seafood tower with mango and chile sauce, on a blue plate': 'La Torre del PoNy, una torre de mariscos con mango y salsa de chile, en un plato azul',
  'A shrimp cocktail in a tall glass, topped with sliced avocado': 'Un cóctel de camarón en copa alta, con rebanadas de aguacate encima',
  'A platter of chile-red grilled prawns and shrimp around a cup of green salsa, on sliced cucumber': 'Una charola de langostinos y camarones asados en chile rojo alrededor de un vasito de salsa verde, sobre pepino en rodajas',
  'Three Baja tacos with creamy green sauce in a steel taco stand': 'Tres tacos Baja con salsa verde cremosa en un soporte de acero para tacos',
  'The PoNy’s Michés sign and the crystal chandelier, seen from the sidewalk through the front window': 'El letrero de PoNy’s Michés y el candelabro de cristal, vistos desde la banqueta por la ventana',
  'A small neon sign glowing in the dark bar: “Live life, don’t let life live you”': 'Un pequeño letrero de neón en el bar oscuro: “Live life, don’t let life live you”',
  'Script neon sign in aqua: “PoNy’s Michés before beaches!”': 'Letrero de neón aqua en letra cursiva: “PoNy’s Michés before beaches!”',
  'The patio at night under the lit blue PoNy’s Michés sign, teal chairs and the bar glowing through the windows': 'El patio de noche bajo el letrero azul de PoNy’s Michés, con sillas turquesa y el bar iluminado tras las ventanas',
  'The PoNy’s Michés storefront at night: the lit blue sign over the patio, string lights and the bar glowing through the windows': 'La fachada de PoNy’s Michés de noche: el letrero azul sobre el patio, las series de luces y el bar iluminado tras las ventanas',
  'Sections': 'Secciones',
  'Welcome': 'Bienvenida',
  'Press': 'Prensa',
  'Drinks': 'Bebidas',
  'Book': 'Reservar',
  'Footer': 'Pie de página',
  "Map: PoNy's Miches at 105 W Portland St, Phoenix, AZ 85003": 'Mapa: PoNy’s Miches en 105 W Portland St, Phoenix, AZ 85003',
  'Quick actions': 'Acciones rápidas',
  "PoNy's Marg in a beaded glass with a salt rim and dried orange and lime wheels": 'La PoNy’s Marg en un vaso labrado con escarchado de sal y rodajas de naranja y limón deshidratadas',
  'Photos of the room': 'Fotos del salón',
  "A table of friends in the room with the living plant wall, the PoNy's Michés sign on it": 'Una mesa de amigos en el salón del muro de plantas, con el letrero de PoNy’s Michés',
  'An artist, back turned, burning a portrait into the wooden wall': 'Un artista, de espaldas, quemando un retrato en el muro de madera',
  'A carved tiki mug with a pink orchid, against green leaves': 'Un tarro tiki tallado con una orquídea rosa, sobre hojas verdes',

  // tab titles
  "PoNy's Miches: Mexican Seafood and Micheladas, Downtown Phoenix": 'PoNy’s Miches: mariscos mexicanos y micheladas en el centro de Phoenix',
  "Menu and prices: PoNy's Miches, Downtown Phoenix": 'Menú y precios: PoNy’s Miches, centro de Phoenix',
  "FAQ: Reservations, Parking and Pickup at PoNy's Miches, Phoenix": 'Preguntas: reservaciones, estacionamiento y pedidos para llevar en PoNy’s Miches, Phoenix',
};

const MONTHS = { January: 'enero', February: 'febrero', March: 'marzo', April: 'abril', May: 'mayo', June: 'junio', July: 'julio',
  August: 'agosto', September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre' };
const DAYS = { today: 'hoy', tomorrow: 'mañana', Monday: 'el lunes', Tuesday: 'el martes', Wednesday: 'el miércoles', Thursday: 'el jueves',
  Friday: 'el viernes', Saturday: 'el sábado', Sunday: 'el domingo' };
// "8 p.m.", "11:30 a.m.", "20:00", "midnight" -> "8 p. m.", "11:30 a. m.", "8 p. m.", "medianoche"
const time = (t) => {
  t = t.trim();
  if (/^midnight$/i.test(t)) return 'medianoche';
  if (/^noon$/i.test(t)) return 'mediodía';
  const h24 = t.match(/^(\d{1,2}):(\d{2})$/);
  if (h24) { let h = +h24[1] % 24; const m = h24[2]; if (!h && m === '00') return 'medianoche'; const ap = h < 12 ? 'a. m.' : 'p. m.'; return `${h % 12 || 12}${m === '00' ? '' : ':' + m} ${ap}`; }
  return t.replace(/a\.m\./, 'a. m.').replace(/p\.m\./, 'p. m.');
};
const at = (t) => (/^(medianoche|mediodía)$/.test(time(t)) ? `a la ${time(t)}` : /^1(:| )/.test(time(t)) ? `a la ${time(t)}` : `a las ${time(t)}`);
const RULES = [
  [/^Open now, until (.+)$/, (m, t) => `Abierto ahora, hasta ${at(t).replace(/^a /, '')}`],
  [/^Closed, opens (\w+) at (.+)$/, (m, d, t) => `Cerrado, abre ${DAYS[d] || d} ${at(t)}`],
  [/^Opens (\w+) at (.+)$/, (m, d, t) => `Abre ${DAYS[d] || d} ${at(t)}`],
  [/^(\d{1,2}(?::\d{2})?\s?[ap]\.m\.) to (.+)$/, (m, a, b) => `${time(a)} a ${time(b) === 'medianoche' ? 'medianoche' : time(b)}`],
  [/^from \$(\d+)$/, (m, n) => 'desde $' + n],
  [/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})$/, (m, mo, d, y) => `${d} de ${MONTHS[mo]} de ${y}`],
];

const KEY = 'pony-lang';
const root = document.documentElement;
let lang = 'en';
try { lang = localStorage.getItem(KEY) === 'es' ? 'es' : 'en'; } catch (e) { /* storage off: English */ }

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const lookup = (en) => {
  const k = norm(en);
  if (!k) return null;
  if (Object.prototype.hasOwnProperty.call(ES, k)) return ES[k];
  for (const [re, fn] of RULES) { const m = k.match(re); if (m) return fn(...m); }
  return null;
};
const keepSpace = (src, out) => src.match(/^\s*/)[0] + out + src.match(/\s*$/)[0];

// text nodes: remember the English and what we wrote, so a later rewrite by another script is told apart from ours
const origText = new WeakMap(), ourText = new WeakMap();
const skip = (el) => !el || el.closest('script, style, template, noscript, [hidden], [data-no-translate], .lang-toggle');
const doText = (n) => {
  if (skip(n.parentElement)) return;
  const cur = n.data;
  const english = ourText.get(n) === cur ? origText.get(n) : cur;
  if (lang === 'en') {
    if (ourText.get(n) === cur && english != null) { ourText.delete(n); if (cur !== english) n.data = english; }
    return;
  }
  const es = lookup(english);
  if (es == null) return;
  const out = keepSpace(english, es);
  if (out === english) return; // same word in both languages: nothing to write or undo
  origText.set(n, english); ourText.set(n, out);
  if (cur !== out) n.data = out;
};
const ATTRS = ['alt', 'aria-label', 'title'];
const origAttr = new WeakMap();
const doAttrs = (el) => {
  if (el.closest('.lang-toggle')) return;
  for (const a of ATTRS) {
    if (!el.hasAttribute(a)) continue;
    const store = origAttr.get(el) || {};
    const cur = el.getAttribute(a);
    const english = store[a] && store[a].out === cur ? store[a].en : cur;
    if (lang === 'en') {
      if (store[a] && store[a].out === cur) { const en = store[a].en; delete store[a]; if (en !== cur) el.setAttribute(a, en); }
      continue;
    }
    const es = lookup(english);
    if (es == null || es === english) continue;
    store[a] = { en: english, out: es }; origAttr.set(el, store);
    if (cur !== es) el.setAttribute(a, es);
  }
};
const walk = (node) => {
  if (node.nodeType === 3) return doText(node);
  if (node.nodeType !== 1) return;
  doAttrs(node);
  const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeType === 3 ? doText(n) : doAttrs(n);
};
const origTitle = document.title;
const apply = () => {
  root.lang = lang;
  root.dataset.lang = lang;
  document.title = lang === 'es' ? (lookup(origTitle) || origTitle) : origTitle;
  walk(document.body);
  // the switch: on = Spanish; the active half is the one filled
  for (const b of document.querySelectorAll('.lang-toggle')) {
    b.setAttribute('aria-checked', String(lang === 'es'));
    b.dataset.active = lang;
  }
  mo.takeRecords();
  document.dispatchEvent(new CustomEvent('pony:lang', { detail: { lang } }));
};

// our own writes queue records too: drop them after each pass, so a pass never feeds the next one
const mo = new MutationObserver((records) => {
  for (const r of records) {
    if (r.type === 'characterData') doText(r.target);
    else if (r.type === 'attributes') doAttrs(r.target);
    else for (const n of r.addedNodes) walk(n);
  }
  mo.takeRecords();
});
mo.observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ATTRS });

document.addEventListener('click', (e) => {
  const b = e.target.closest?.('.lang-toggle');
  if (!b) return;
  lang = lang === 'es' ? 'en' : 'es';
  try { localStorage.setItem(KEY, lang); } catch (err) { /* not kept */ }
  apply();
});

apply();
