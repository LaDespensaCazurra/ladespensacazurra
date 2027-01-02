const VARIEDADES_CATALOGO = [
  {
    id: "cecinas", nombre: "Cecina de León", imagen: "",
    resumen: "Vacuno salado, ahumado y curado al aire: la gran seña de identidad leonesa, ahora también en versión wagyu.",
    texto: [
      "La cecina de León se elabora con piezas de vacuno que se salan, se ahúman ligeramente y se curan al aire durante meses en los secaderos de la montaña. Cuenta con Indicación Geográfica Protegida (IGP).",
      "Tiene un color rojo oscuro, poca grasa y un sabor intenso y ligeramente ahumado. Se corta en lonchas muy finas y se toma tal cual, con un hilo de aceite de oliva.",
      "Además, tenemos cecinas de razas especiales: de Angus, de toro de lidia y de wagyu, una raza japonesa famosa por su grasa infiltrada (el marmoleo), que da una cecina más jugosa en la que la grasa se funde al tomarla."
    ],
    disfrutar: [
      "En lonchas finas, a temperatura ambiente, con aceite de oliva virgen extra.",
      "Con queso curado y un tinto de mencía.",
      "Sobre pan tostado, con un toque de miel.",
      "La de wagyu, sola y a temperatura ambiente, para notar cómo se funde su grasa."
    ],
    marcas: [
      {
        nombre: "Embutidos Palazuelo",
        origen: "Villaquejida (León)",
        texto: "Empresa familiar del sur de León dedicada a la elaboración de embutidos y salazones desde hace generaciones. Cría su propio ganado y elabora de forma artesanal.",
        productos: ["Cecina de wagyu loncheada", "Cecina de toro de lidia loncheada", "Cecina de vacuno loncheada"]
      }
    ]
  },
  {
    id: "embutidos", nombre: "Embutidos", imagen: "",
    resumen: "Chorizo, jamón, lomo, botillo y adobados: la tradición de la matanza leonesa.",
    texto: [
      "León tiene una larga tradición chacinera, ligada a la matanza. Sus embutidos se elaboran con carne de cerdo, pimentón, ajo y sal, y se curan despacio en un clima frío y seco.",
      "Además de los clásicos, como el chorizo de herradura, el lomo o el jamón, la matanza deja adobados y especialidades muy nuestras: costilla adobada, lengua de vaca curada, morcilla o callos, en este caso de búfalo.",
      "Y no puede faltar el botillo de León: costilla, rabo y otras piezas del cerdo adobadas con pimentón y ajo, embutidas en el ciego y ahumadas. Se cuece despacio y se sirve con patatas y berza."
    ],
    disfrutar: [
      "Chorizo y morcilla: a la plancha, en bocadillo o en un guiso de legumbres.",
      "Botillo: cocido lentamente, con patatas, berza y el resto de la olla.",
      "Curados: en tabla, con pan y queso.",
      "Picadillo: salteado en la sartén y con huevos fritos.",
      "Costilla, morro y oreja adobados: a la plancha o al horno, bien dorados."
    ],
    marcas: [
      {
        nombre: "Embutidos Palazuelo",
        origen: "Villaquejida (León)",
        texto: "Empresa familiar del sur de León dedicada a la elaboración de embutidos y salazones desde hace generaciones. Cría su propio ganado y elabora de forma artesanal.",
        grupos: [
          { titulo: "Chorizo y salchichón", productos: ["Chorizo de herradura dulce", "Chorizo de herradura picante", "Chorizo extra loncheado", "Salchichón loncheado"] },
          { titulo: "Jamón, lomo y panceta", productos: ["Centro de jamón", "Jamón ibérico loncheado", "Jamón serrano reserva", "Lomo curado", "Lomo loncheado", "Panceta curada"] },
          { titulo: "Adobados y especialidades", productos: ["Costilla adobada", "Lengua curada de vaca loncheada", "Callos de búfalo", "Morcilla curada", "Morcilla de ciervo", "Morcilla en tarro"] }
        ]
      },
      {
        nombre: "Embutidos Ezequiel",
        productos: ["Chorizo al ajo negro", "Chorizo ciervo y cerdo", "Chorizo extra herradura", "Chorizo extra picante herradura", "Chorizo vaca herradura", "Taco cecina"]
      }
    ]
  },
  {
    id: "vinos", nombre: "Vinos y licores", imagen: "",
    resumen: "Vinos de León con uvas autóctonas, un mencía del Bierzo, un verdejo de Rueda y licores de Valdevimbre.",
    texto: [
      "La provincia de León cuenta con dos denominaciones de origen: Bierzo y León.",
      "La D.O. León apuesta por sus variedades autóctonas: la prieto picudo, una uva tinta que solo se cultiva en el sur de la provincia, y la albarín blanco, una uva muy aromática, de maduración temprana, que estuvo a punto de desaparecer.",
      "Junto a ellos tenemos un verdejo de Rueda, el vino blanco más popular de España: fresco, aromático y muy fácil de beber."
    ],
    disfrutar: [
      "Mencía con embutidos, cecina y carnes a la brasa.",
      "Godello con quesos suaves y pescados.",
      "Rosado de prieto picudo con tablas de curados.",
      "Tinto de prieto picudo con cecina, embutidos y asados.",
      "Albarín con quesos de oveja, pescados y aperitivos.",
      "Verdejo, bien frío, con marisco, ensaladas y arroces."
    ],
    marcas: [
      {
        nombre: "Pardevalles",
        origen: "Valdevimbre (León) · D.O. León",
        texto: "Bodega familiar fundada en 1949 por Rafael Alonso y llevada hoy por la segunda y la tercera generación. Fue una de las impulsoras de la D.O. León y trabaja 38 hectáreas de viñedo propio de prieto picudo y albarín. Sus barricas descansan en una cueva de más de 300 años.",
        productos: ["Pardevalles Albarín 2025 (blanco)"]
      },
      {
        nombre: "Isabelino",
        origen: "Bodega Reina de Castilla · D.O. Rueda",
        texto: "Verdejo de Rueda, elaborado al 100 % con esta uva: un blanco fresco, con buena acidez y muy aromático.",
        productos: ["Isabelino Verdejo 2025"]
      },
      {
        nombre: "Cuatro Pasos",
        origen: "Cacabelos (León) · D.O. Bierzo",
        texto: "Proyecto en el Bierzo de Bodegas Martín Códax, conocida por sus albariños de Rías Baixas, con bodega en el centro histórico de Cacabelos. Su tinto, 100 % mencía, nace de viñas de unos 80 años plantadas en suelos de pizarra en cuatro pueblos: Otero, Hornija, Corullón y Valtuille. El nombre viene de unas huellas de oso que aparecieron en una de sus viñas.",
        productos: ["Cuatro Pasos Mencía (tinto)"]
      },
      {
        nombre: "Los Prietos",
        origen: "Valdevimbre (León)",
        texto: "Destilería fundada en 1944 y llevada por tres generaciones de la misma familia, especializada en aguardientes y licores. Su vermut se elabora con uva prieto picudo de la zona.",
        productos: ["Aguardiente (40º)", "Licor de hierbas (30º)", "Crema de orujo (15º)", "Licor de café (30º)", "Vermut (15º)"]
      },
      {
        nombre: "Bodega Palomares",
        productos: ["Impresiones (blanco)", "Impresiones (rosado)"]
      },
      {
        nombre: "Bodega Habla",
        productos: ["Habla de ti (blanco)"]
      }
    ]
  },
  {
    id: "mieles", nombre: "Mieles", imagen: "",
    resumen: "Mieles de montaña, de bosque y de flores, con sabores muy distintos según de dónde vengan.",
    texto: [
      "Las mieles de La Cazurra cambian de color y de sabor según las flores que visitan las abejas: la de montaña y la de bosque son más oscuras e intensas, la de zarzamora tiene un punto afrutado y la multifloral es la más suave y dulce.",
      "Si no sabes cuál elegir, el pack de 3 mieles permite probarlas y compararlas.",
      "Es normal que la miel cristalice con el tiempo. Basta calentarla al baño maría, sin hervirla, para que recupere su textura."
    ],
    disfrutar: [
      "Con queso curado o con queso azul.",
      "Sobre tostadas, yogur o requesón.",
      "Para endulzar infusiones."
    ],
    marcas: [
      { nombre: "Miel La Cazurra", origen: "Montaña de León", productos: ["Miel de montaña", "Miel de bosque", "Miel de zarzamora", "Miel multifloral", "Pack de 3 mieles"] }
    ]
  },
  {
    id: "quesos", nombre: "Quesos", imagen: "",
    resumen: "Quesos artesanos de oveja: cremosos, tiernos, curados, añejos y en aceite.",
    texto: [
      "En la despensa tenemos quesos artesanos de oveja de pequeñas queserías, desde los cremosos y mantecosos hasta los curados y añejos, de sabor intenso.",
      "También hay quesos con un toque distinto: tiernos con trufa, con pistachos o con ajo negro, y curados en manteca ibérica o en aceite de oliva virgen extra."
    ],
    disfrutar: [
      "Valdeón con miel, membrillo o nueces.",
      "Quesos curados con un vino tinto.",
      "Quesos suaves en tabla, a temperatura ambiente.",
      "Los de pasta blanda (rulo, Penicillium): a temperatura ambiente, untados en pan o gratinados.",
      "Queso en aceite: de aperitivo, con pan para mojar el aceite."
    ],
    marcas: [
      {
        nombre: "Zarandiel",
        origen: "Valle del Curueño (León)",
        texto: "Quesería artesana que desde 2015 elabora sus quesos solo con la leche de su propio rebaño de ovejas. Fue pionera en León con los quesos de oveja de pasta blanda y corteza de Penicillium, al estilo del camembert y el brie, que normalmente se hacen con leche de vaca o de cabra.",
        productos: ["Queso Curueño (pata de mulo) mantecoso", "Queso Llágano cremoso de oveja", "Queso semicurado de oveja", "Crema de queso de oveja", "Queso Curueño pata de mulo (curado)"]
      },
      {
        nombre: "Marqués de Mendiola",
        origen: "Ciempozuelos (Madrid)",
        texto: "Quesería artesana de una finca familiar en el Parque Regional del Sureste, que elabora sus quesos con la leche de su propio rebaño de ovejas y acumula numerosos premios.",
        productos: ["Queso añejo artesano de oveja", "Queso curado en manteca ibérica", "Queso curado con aceite de oliva virgen extra", "Queso tierno con trufa", "Queso tierno con pistachos", "Queso tierno con ajo negro"]
      }
    ]
  },
  {
    id: "conservas", nombre: "Conservas y untables", imagen: "",
    resumen: "Verduras de la huerta leonesa, platos de ternera listos para calentar y pinchos y untables para el aperitivo.",
    texto: [
      "Conservas elaboradas con productos de León, listas para abrir y llevar a la mesa.",
      "Hay verduras, salsas y cremas de la huerta, legumbres y platos de cuchara, y guisos de ternera que solo hay que calentar."
    ],
    disfrutar: [
      "Untados en pan tostado, como aperitivo.",
      "En una tabla, junto a embutidos y quesos.",
      "La morcilla, caliente, con pan o sobre patatas.",
      "Pimientos asados y escalivada: con un buen aceite, como guarnición o sobre una tosta.",
      "Cocido, garbanzos y caldereta: calentar y listo, como recién hechos."
    ],
    marcas: [
      {
        nombre: "La Huerta del Fresno",
        origen: "Fresno de la Vega (León)",
        texto: "Empresa familiar de Fresno de la Vega, el pueblo al que llaman «el huerto de León», famoso por su pimiento morrón. Cultiva sus propias fincas y elabora conservas de forma artesana, sin aditivos artificiales, envasadas y etiquetadas a mano. En 2022 fue elegida Productor Leonés del año por la Academia Leonesa de Gastronomía.",
        grupos: [
          { titulo: "Verduras", productos: ["Pimiento Entrecallao", "Pimiento morrón asado", "Escalivada tradicional", "Pisto de verduras casero", "Puerro al natural", "Tacos de puerro en vinagreta silvestre"] },
          { titulo: "Salsas y cremas", productos: ["Tomate frito natural", "Tomate natural triturado", "Salsa picante La Fragua", "Crema de puerro, calabacín y manzana", "Crema de calabaza, zanahoria y jengibre"] },
          { titulo: "Platos de cuchara", productos: ["Cocido tradicional leonés", "Lentejas terracampinas", "Garbanzos con setas"] }
        ]
      },
      {
        nombre: "Tu Ternera en Casa",
        origen: "Montaña leonesa",
        texto: "Aída y David son ganaderos: crían terneros de raza Parda de Montaña en extensivo en la montaña leonesa y con su carne cocinan platos tradicionales en conserva.",
        productos: ["Caldereta de ternera tradicional", "Albóndigas de ternera en salsa de verduras", "Albóndigas de ternera en salsa de tomate"]
      }
    ]
  },
  {
    id: "dulces", nombre: "Dulces", imagen: "",
    resumen: "Chocolates artesanos de León para la sobremesa o para regalar.",
    texto: [
      "León tiene una larga tradición chocolatera, sobre todo en la comarca de Astorga, una de las primeras zonas de Europa donde se tomó chocolate.",
      "Nuestros chocolates vienen de Castrocontrigo, muy cerca de allí: tabletas de chocolate negro y con leche, chocolate a la taza y turrón."
    ],
    disfrutar: [
      "Con el café de la sobremesa.",
      "Para completar una cesta de regalo.",
      "El chocolate negro, con un vino tinto.",
      "El chocolate a la taza, bien espeso, con churros o picatostes."
    ],
    marcas: [
      {
        nombre: "Chocolates Santocildes",
        origen: "Castrocontrigo (León)",
        texto: "Familia de chocolateros con más de cien años de historia, que va ya por la quinta generación. Elaboran su chocolate de forma natural y sin aditivos, y su chocolate negro del 80 % es uno de los más reconocidos.",
        productos: ["Chocolate negro 80 % con almendras", "Chocolate negro 80 % con miel", "Chocolate negro 75 % con frutos rojos", "Chocolate extrafino con leche y almendras enteras", "Chocolate 3 sabores", "Chocolate a la taza familiar", "Turrón de leche"]
      }
    ]
  },
  {
    id: "la-chinata", nombre: "Productos La Chinata", imagen: "",
    resumen: "Aceite de oliva virgen extra, condimentos, patés, aperitivos, dulces, cosmética natural y cestas de la marca extremeña La Chinata.",
    texto: [
      "La Chinata es una marca extremeña de la empresa familiar Netasa, fundada en 1975 en Plasencia (Cáceres). Su nombre viene de cómo se llama a los vecinos de Malpartida de Plasencia, el pueblo natal de su fundador.",
      "Se hizo famosa por su pimentón de La Vera ahumado, con Denominación de Origen Protegida y su icónica lata roja. Con los años ha ampliado su catálogo con aceite de oliva virgen extra, aperitivos, patés, mermeladas y dulces.",
      "También tiene una línea de cosmética elaborada con aceite de oliva: jabones, cremas, bálsamos y champú."
    ],
    disfrutar: [
      "El dulce y el agridulce: en paellas, guisos, salsas y gazpacho.",
      "Pulpo y pescado, con un toque de pimentón y aceite de oliva.",
      "El picante: para embutidos caseros, adobos y marinadas.",
      "El aceite de oliva virgen extra: en crudo, sobre pan, ensaladas y verduras.",
      "Patés y cremas: untados en regañás, como aperitivo."
    ],
    marcas: [
      {
        nombre: "La Chinata",
        origen: "Plasencia (Cáceres)",
        grupos: [
          { titulo: "Aceites, vinagres y condimentos", productos: ["Biberón de AOVE rojo", "Biberón de AOVE verde", "Biberón de AOVE amarillo", "Aceite de oliva virgen extra, botella cuadrada", "Aceite de oliva virgen extra, botella de vidrio", "Aceite de oliva virgen extra Manzanilla Cacereña", "Vinagre de Jerez", "Crema balsámica con sabor a higo", "Condimento de vinagre balsámico con higo", "Condimento de vinagre balsámico con miel", "Condimento de trufa", "Condimento de boletus edulis", "Condimento de romero y pimienta", "Escamas de pimentón dulce", "Molinillo de sal rosa del Himalaya", "Pack de sales condimentadas", "Mayonesa de trufa", "Lata AOVE 5L", "Lata AOVE 3L", "Lata AOVE 250ml", "Lata AOVE ESPAÑA 100ml", "Lata AOVE EXTREMADURA 100ml", "Salsa Brava", "Vinagre de Jerez 100 ml"] },
          { titulo: "Patés y cremas para untar", productos: ["Crema de boletus y trufa", "Crema de pimientos y aceitunas", "Crema de queso Torta Extremeña", "Pack de 3 cremas de queso", "Pesto", "Paté de ciervo al Pedro Ximénez", "Paté de faisán con trufas", "Paté de ibérico con cerezas", "Paté ibérico al pimentón con AOVE", "Paté de secreto ibérico", "Paté de morcilla con piñones", "Paté de langosta", "Paté de bonito con piquillos", "Paté de pulpo a la gallega", "Hummus con AOVE", "Crema de queso de cabra con cebolla caramelizada", "Paté de cangrejo", "Crema de queso azul con trufa"] },
          { titulo: "Aperitivos y conservas", productos: ["Aceituna Campo Real", "Aceituna manzanilla partida al pimentón", "Aceituna gordal rellena de jalapeño", "Piparras con AOVE", "Pimientos rellenos de jamón", "Carrilleras de cerdo", "Morcilla patatera", "Queso de oveja con aceite", "Cebolla caramelizada al vinagre de Jerez", "Mermelada de pimiento asado", "Mermelada de manzana con canela", "Mermelada de mango con cava", "Regañás con AOVE", "Cerveza artesana aceituna"] },
          { titulo: "Dulces y mieles", productos: ["Polvorones de almendra", "Polvorones de pistacho", "Galletas de chocolate con AOVE", "Miel de azahar", "Miel de romero"] },
          { titulo: "Cosmética natural", productos: ["Sérum facial regenerador antioxidante", "Crema hidronutritiva facial 24 h", "Crema regeneradora intensiva", "Crema facial nutritiva CBD", "Contorno de ojos CBD", "Aceite calmante CBD", "Aceite reparador de noche", "Aceite milagroso", "Bálsamo desmaquillante rostro y ojos", "Mascarilla facial hidratante reparadora", "Crema hidratante de miel", "Gel de baño de miel", "Aceite gel de baño de higo", "Champú suave Natural Edition", "Bálsamo labial de cereza", "Bálsamo reparador de labios y nariz", "Jabón de manos exfoliante Botánica", "Jabón al aceite de oliva", "Jabón al aceite de oliva plisado", "Pack de 4 jabones artesanos", "Acondicionador capilar AOVE"] },
          { titulo: "Cestas y lotes", productos: ["Box S Campo", "Cesta S Picoteo", "Cesta M Selección", "Cesta cosmética de miel"] }
        ]
      }
    ]
  }
];

const IMAGENES_CATALOGO = {
  "Aceite calmante CBD": "img/aceite_cbd.webp",
  "Aceite de oliva virgen extra, botella cuadrada": "img/aceite_cuadrado.webp",
  "Aceite de oliva virgen extra Manzanilla Cacereña": "img/aceite_mazanilla.webp",
  "Aceite de oliva virgen extra, botella de vidrio": "img/aceite_normal.webp",
  "Aceite gel de baño de higo": "img/aceite_gel_higo.webp",
  "Aceite milagroso": "img/milagroso.webp",
  "Aceite reparador de noche": "img/aceite_noche.webp",
  "Aceituna Campo Real": "img/campo_real.webp",
  "Aceituna gordal rellena de jalapeño": "img/gordal_jalapeno.webp",
  "Aceituna manzanilla partida al pimentón": "img/aceituna_manzanilla.webp",
  "Aguardiente (40º)": "img/aguardiente.webp",
  "Albóndigas de ternera en salsa de tomate": "img/albondigas_salsa_tomate.webp",
  "Albóndigas de ternera en salsa de verduras": "img/albondigas_ternera.webp",
  "Bálsamo desmaquillante rostro y ojos": "img/desmaquillante.webp",
  "Bálsamo labial de cereza": "img/balsamo_cereza.webp",
  "Bálsamo reparador de labios y nariz": "img/balsamo_reparador.webp",
  "Biberón de AOVE amarillo": "img/biberon_amarillo.webp",
  "Biberón de AOVE rojo": "img/biberon_rojo.webp",
  "Biberón de AOVE verde": "img/biberon_verde.webp",
  "Botillo de León": "img/botillo_leon.webp",
  "Box S Campo": "img/box_s_campo.webp",
  "Caldereta de ternera tradicional": "img/caldereta_ternera.webp",
  "Callos de búfalo": "img/callos_bufalo.webp",
  "Carrilleras de cerdo": "img/carrilleras.webp",
  "Cebolla caramelizada al vinagre de Jerez": "img/cebolla_caramelizada.webp",
  "Cecina de Angus": "img/cecina_angus.webp",
  "Cecina de toro de lidia loncheada": "img/cecina_toro_lidia.webp",
  "Cecina de vacuno loncheada": "img/cecina_vacuno.webp",
  "Cecina de wagyu loncheada": "img/cecina_wagyu.webp",
  "Centro de jamón": "img/centro_jamon.webp",
  "Cesta cosmética de miel": "img/cesta_miel.webp",
  "Cesta M Selección": "img/cesta_m_seleccion.webp",
  "Cesta S Picoteo": "img/cesta_s_picoteo.webp",
  "Champú suave Natural Edition": "img/champu.webp",
  "Chocolate 3 sabores": "img/3_chocolates.webp",
  "Chocolate a la taza familiar": "img/chocolate_taza.webp",
  "Chocolate extrafino con leche y almendras enteras": "img/extrafino_leche_almendras.webp",
  "Chocolate negro 75 % con frutos rojos": "img/negro_frutos_rojos.webp",
  "Chocolate negro 80 % con almendras": "img/negro_almendras.webp",
  "Chocolate negro 80 % con miel": "img/negro_miel.webp",
  "Chorizo de herradura dulce": "img/chorizo_herradura_dulce.webp",
  "Chorizo de herradura picante": "img/chorizo_picante_herradura.webp",
  "Chorizo extra loncheado": "img/sobre_chorizo.webp",
  "Cocido tradicional leonés": "img/cocido.webp",
  "Condimento de boletus edulis": "img/condimento_boletus.webp",
  "Condimento de romero y pimienta": "img/romero_pimienta.webp",
  "Condimento de trufa": "img/condimento_trufa.webp",
  "Condimento de vinagre balsámico con higo": "img/vinagre_higo.webp",
  "Condimento de vinagre balsámico con miel": "img/vinagre_miel.webp",
  "Contorno de ojos CBD": "img/contorno_cbd.webp",
  "Costilla adobada": "img/costilla_adobada.webp",
  "Crema balsámica con sabor a higo": "img/crema_higo.webp",
  "Crema de boletus y trufa": "img/crema_boletus.webp",
  "Crema de calabaza, zanahoria y jengibre": "img/crema_calabaza.webp",
  "Crema de orujo (15º)": "img/crema_orujo.webp",
  "Crema de pimientos y aceitunas": "img/crema_pimientos.webp",
  "Crema de puerro, calabacín y manzana": "img/crema_puerro.webp",
  "Crema de queso de oveja": "img/crema_queso.webp",
  "Crema de queso Torta Extremeña": "img/crema_queso_torta.webp",
  "Crema facial nutritiva CBD": "img/crema_cbd.webp",
  "Crema hidratante de miel": "img/crema_miel_360.webp",
  "Crema hidronutritiva facial 24 h": "img/crema_hidronutritiva.webp",
  "Crema regeneradora intensiva": "img/crema_regeneradora.webp",
  "Cuatro Pasos Mencía (tinto)": "img/cuatro_pasos.webp",
  "Escalivada tradicional": "img/escalivada.webp",
  "Escamas de pimentón dulce": "img/escamas_pimenton.webp",
  "Galletas de chocolate con AOVE": "img/galletas.webp",
  "Garbanzos con setas": "img/garbanzos.webp",
  "Gel de baño de miel": "img/gel_bano_miel.webp",
  "Habla de ti (blanco)": "img/vino_habla_ti.webp",
  "Impresiones (blanco)": "img/impresiones_blanco.webp",
  "Impresiones (rosado)": "img/impresiones_rosado.webp",
  "Isabelino Verdejo 2025": "img/isabelino_verdejo.webp",
  "Jabón al aceite de oliva": "img/jabon_aceite.webp",
  "Jabón al aceite de oliva plisado": "img/jabon_plisado.webp",
  "Jabón de manos exfoliante Botánica": "img/jaboon_manos.webp",
  "Jamón ibérico loncheado": "img/sobre_jamon_iberico.webp",
  "Jamón serrano reserva": "img/sobre_jamon_serrano_reserva.webp",
  "Lengua curada de vaca loncheada": "img/sobre_lengua_vaca.webp",
  "Lentejas terracampinas": "img/lentejas.webp",
  "Licor de café (30º)": "img/licor_cafe.webp",
  "Licor de hierbas (30º)": "img/licor_hierbas.webp",
  "Lomo curado": "img/lomo_curado.webp",
  "Lomo loncheado": "img/sobre_lomo.webp",
  "Mascarilla facial hidratante reparadora": "img/mascarilla.webp",
  "Mayonesa de trufa": "img/mayonesa.webp",
  "Mermelada de mango con cava": "img/mermelada_mango.webp",
  "Mermelada de manzana con canela": "img/mermelada_manzana.webp",
  "Mermelada de pimiento asado": "img/mermelada_pimiento.webp",
  "Miel de azahar": "img/miel_azahar.webp",
  "Miel de bosque": "img/miel_bosque.webp",
  "Miel de montaña": "img/miel_montana.webp",
  "Miel de romero": "img/miel _romero.webp",
  "Miel de zarzamora": "img/miel_zarzamora.webp",
  "Miel multifloral": "img/miel_multifloral.webp",
  "Molinillo de sal rosa del Himalaya": "img/sal_himalaya.webp",
  "Morcilla curada": "img/morcilla_curada.webp",
  "Morcilla de ciervo": "img/morcilla_ciervo.webp",
  "Morcilla en tarro": "img/morcilla_tarro.webp",
  "Morcilla patatera": "img/morcilla_patatera.webp",
  "Pack de 3 cremas de queso": "img/pack_3_quesos.webp",
  "Pack de 3 mieles": "img/pack_mieles.webp",
  "Pack de 4 jabones artesanos": "img/pack_jabones.webp",
  "Pack de sales condimentadas": "img/pack_sal.webp",
  "Panceta curada": "img/panceta_curada.webp",
  "Pardevalles Albarín 2025 (blanco)": "img/pardevalles_alvarin.webp",
  "Paté de bonito con piquillos": "img/pate_bonito.webp",
  "Paté de ciervo al Pedro Ximénez": "img/pate_ciervo.webp",
  "Paté de faisán con trufas": "img/pate_faisan.webp",
  "Paté de ibérico con cerezas": "img/pate_iberico_cerezas.webp",
  "Paté de langosta": "img/pate_langosta.webp",
  "Paté de morcilla con piñones": "img/pate_morcilla.webp",
  "Paté de pulpo a la gallega": "img/pate_pulpo.webp",
  "Paté de secreto ibérico": "img/pate_secreto.webp",
  "Paté ibérico al pimentón con AOVE": "img/pate_iberico_pimenton.webp",
  "Pesto": "img/pesto.webp",
  "Pimiento Entrecallao": "img/pimiento_callao.webp",
  "Pimiento morrón asado": "img/pimiento_morron.webp",
  "Pimientos rellenos de jamón": "img/pimientos_rellenos.webp",
  "Piparras con AOVE": "img/piparras.webp",
  "Pisto de verduras casero": "img/pisto_verduras.webp",
  "Polvorones de almendra": "img/polvorones_almendra.webp",
  "Polvorones de pistacho": "img/polvorones_pistacho.webp",
  "Puerro al natural": "img/puerros_natural.webp",
  "Queso añejo artesano de oveja": "img/mendola_anejo.webp",
  "Queso curado con aceite de oliva virgen extra": "img/mendola_aceite_oliva.webp",
  "Queso curado en manteca ibérica": "img/mendola_manteca_iberica.webp",
  "Queso Curueño (pata de mulo) mantecoso": "img/pata_mulo.webp",
  "Queso de oveja con aceite": "img/queso_oveja.webp",
  "Queso Llágano cremoso de oveja": "img/llagano_cremoso.webp",
  "Queso semicurado de oveja": "img/semicurado.webp",
  "Queso tierno con ajo negro": "img/mendola_ajo_negro.webp",
  "Queso tierno con pistachos": "img/mendola_pistacho.webp",
  "Queso tierno con trufa": "img/mendola_trufa.webp",
  "Regañás con AOVE": "img/reganas.webp",
  "Salchichón loncheado": "img/salchichon_sobre.webp",
  "Salsa picante La Fragua": "img/fragua_picante.webp",
  "Sérum facial regenerador antioxidante": "img/serum.webp",
  "Tacos de puerro en vinagreta silvestre": "img/tacos_puerro.webp",
  "Tomate frito natural": "img/tomate_frito_natural.webp",
  "Tomate natural triturado": "img/tomate_triturado.webp",
  "Turrón de leche": "img/turron_leche.webp",
  "Vermut (15º)": "img/vermut.webp",
  "Vinagre de higo": "img/vinagre_higo.webp",
  "Vinagre de Jerez": "img/vinagre.webp",
  "Vino Habla de ti": "img/vino_habla_ti.webp",
  "Vino impresiones blanco": "img/vino_impresiones_blanco.png", 
  "Vino impresiones tinto": "img/vino_impresiones_tinto.png",
  "Queso Curueño pata de mulo (curado)": "img/zarandiel_queso_curado.webp",
  "Chorizo al ajo negro": "img/chorizo_ajo_negro.webp",
  "Chorizo ciervo y cerdo": "img/chorizo_ciervo_cerdo.webp",
  "Chorizo extra herradura": "img/chorizo_extra_herradura.webp",
  "Chorizo extra picante herradura": "img/chorizo_extra_picante_herradura.webp",
  "Chorizo vaca herradura": "img/horizo_vaca_herradura.webp",
  "Taco cecina": "img/taco_cecina.webp",
  "Lata AOVE 5L": "img/lata_AOVE_5L.webp",
  "Lata AOVE 3L": "img/lata_AOVE_3L.webp",
  "Lata AOVE 250ml": "img/lata_AOVE_250ml.webp",
  "Lata AOVE ESPAÑA 100ml": "img/AOVE_españa_100ml.webp",
  "Lata AOVE EXTREMADURA 100ml": "img/AOVE_extremadura_100ml.webp",
  "Hummus con AOVE": "img/hummus_AOVE.webp",
  "Salsa Brava": "img/salsa_brava.webp",
  "Crema de queso de cabra con cebolla caramelizada": "img/pate_queso_cabra.webp",
  "Paté de cangrejo": "img/pate_cangrejo.webp",
  "Crema de queso azul con trufa": "img/crema_queso_azul_trufa.webp",
  "Acondicionador capilar AOVE": "img/acondicionador_AOVE.webp",
  "Cerveza artesana aceituna": "img/cerveza_aceituna.webp",
  "Vinagre de Jerez 100 ml": "img/vinagre_jerez_100ml.webp"
};

// Fotos nuevas de producto: se funden con el fondo. Las cestas conservan el suyo.
const PRODUCTOS_SIN_FONDO = new Set([
  "Queso Curueño pata de mulo (curado)", "Turrón de leche",
  "Caldereta de ternera tradicional", "Albóndigas de ternera en salsa de verduras", "Albóndigas de ternera en salsa de tomate",
  "Chorizo al ajo negro", "Chorizo ciervo y cerdo", "Chorizo extra herradura", "Chorizo extra picante herradura", "Chorizo vaca herradura", "Taco cecina",
  "Lata AOVE 5L", "Lata AOVE 3L", "Lata AOVE 250ml", "Lata AOVE ESPAÑA 100ml", "Lata AOVE EXTREMADURA 100ml",
  "Hummus con AOVE", "Salsa Brava", "Crema de queso de cabra con cebolla caramelizada", "Paté de cangrejo", "Crema de queso azul con trufa",
  "Acondicionador capilar AOVE", "Cerveza artesana aceituna", "Vinagre de Jerez 100 ml"
]);

function claseImagenProducto(nombre) {
  if (nombre === "Cesta cosmética de miel") return "img-cesta";
  return PRODUCTOS_SIN_FONDO.has(nombre) ? "img-sin-fondo" : "";
}

const ALIAS_SLUG_CATALOGO = {
  "cecina-wagyu-loncheada": "cecina-wagyu",
  "cecina-toro-de-lidia-loncheada": "cecina-toro-lidia",
  "cecina-de-vacuno-loncheada": "cecina-vacuno",
  "cecina-de-angus": "cecina-angus",
  "chorizo-de-herradura-dulce": "chorizo-herradura-dulce",
  "chorizo-de-herradura-picante": "chorizo-herradura-picante",
  "chorizo-extra-loncheado": "chorizo-extra",
  "salchichon-loncheado": "salchichon",
  "jamon-iberico-loncheado": "jamon-iberico",
  "jamon-serrano-reserva": "jamon-serrano",
  "lomo-loncheado": "lomo",
  "panceta-curada": "panceta",
  "lengua-curada-de-vaca-loncheada": "lengua-vaca",
  "callos-de-bufalo": "callos-bufalo",
  "botillo-de-leon": "botillo",
  "pardevalles-albarin-2025-blanco": "pardevalles"
};

const PRECIOS_Y_STOCK = {
  "cecina-de-wagyu-loncheada": { formato: "50 g", precio: 8.99, agotado: false },
  "cecina-de-toro-de-lidia-loncheada": { formato: "100 g", precio: 8.99, agotado: false },
  "cecina-de-vacuno-loncheada": { formato: "100 g", precio: 8.5, agotado: false },
  "chorizo-de-herradura-dulce": { formato: "500 g aprox.", precio: 8.99, agotado: false },
  "chorizo-de-herradura-picante": { formato: "500 g", precio: 8.99, agotado: false },
  "chorizo-extra-loncheado": { formato: "100 g", precio: 6.5, agotado: false },
  "salchichon-loncheado": { formato: "100 g", precio: 6.5, agotado: false },
  "centro-de-jamon": { formato: "780 g aprox.", precio: 16.99, agotado: false },
  "jamon-iberico-loncheado": { formato: "100 g", precio: 8.99, agotado: false },
  "jamon-serrano-reserva": { formato: "100 g", precio: 8.4, agotado: false },
  "lomo-curado": { formato: "540 g", precio: 12.6, agotado: false },
  "lomo-loncheado": { formato: "100 g", precio: 7.5, agotado: false },
  "panceta-curada": { formato: "390 g", precio: 5.99, agotado: false },
  "costilla-adobada": { formato: "500 g", precio: 5.8, agotado: true },
  "lengua-curada-de-vaca-loncheada": { formato: "100 g", precio: 9.99, agotado: false },
  "callos-de-bufalo": { formato: "580 g aprox.", precio: 7.99, agotado: false },
  "morcilla-curada": { formato: "600 g", precio: 6.75, agotado: false },
  "morcilla-de-ciervo": { formato: "265 g aprox.", precio: 5.6, agotado: false },
  "morcilla-en-tarro": { formato: "300 g", precio: 7.5, agotado: false },
  "chorizo-al-ajo-negro": { formato: "425 g", precio: 8.9, agotado: false },
  "chorizo-ciervo-y-cerdo": { formato: "325 g", precio: 7.9, agotado: false },
  "chorizo-extra-herradura": { formato: "425 g", precio: 8.4, agotado: false },
  "chorizo-extra-picante-herradura": { formato: "425 g", precio: 8.4, agotado: false },
  "chorizo-vaca-herradura": { formato: "425 g", precio: 7.9, agotado: false },
  "taco-cecina": { formato: "", precio: 12.5, agotado: false },
  "pardevalles-albarin-2025-blanco": { formato: "", precio: 10.99, agotado: false },
  "isabelino-verdejo-2025": { formato: "", precio: 7.5, agotado: false },
  "cuatro-pasos-mencia-tinto": { formato: "", precio: 8.7, agotado: false },
  "aguardiente-40": { formato: "", precio: 11.5, agotado: false },
  "licor-de-hierbas-30": { formato: "", precio: 11.99, agotado: false },
  "crema-de-orujo-15": { formato: "", precio: 11.99, agotado: false },
  "licor-de-cafe-30": { formato: "", precio: 10.99, agotado: false },
  "vermut-15": { formato: "", precio: 11.5, agotado: false },
  "miel-de-montana": { formato: "440 g", precio: 7.6, agotado: false },
  "miel-de-bosque": { formato: "440 g", precio: 7.6, agotado: false },
  "miel-de-zarzamora": { formato: "", precio: 8.2, agotado: false },
  "miel-multifloral": { formato: "950 g", precio: 12.99, agotado: false },
  "pack-de-3-mieles": { formato: "40 g/ud", precio: 8.7, agotado: false },
  "queso-curueno-pata-de-mulo-mantecoso": { formato: "300 g aprox.", precio: 8.5, agotado: false },
  "queso-llagano-cremoso-de-oveja": { formato: "580 g aprox.", precio: 7.99, agotado: false },
  "queso-semicurado-de-oveja": { formato: "580 g aprox.", precio: 11.99, agotado: false },
  "crema-de-queso-de-oveja": { formato: "200 g", precio: 5.99, agotado: true },
  "queso-anejo-artesano-de-oveja": { formato: "240 g aprox.", precio: 9.5, agotado: false },
  "queso-curado-en-manteca-iberica": { formato: "250 g aprox.", precio: 9.7, agotado: false },
  "queso-curado-con-aceite-de-oliva-virgen-extra": { formato: "240 g aprox.", precio: 9.7, agotado: false },
  "queso-tierno-con-trufa": { formato: "250 g aprox.", precio: 9.5, agotado: false },
  "queso-tierno-con-pistachos": { formato: "250 g aprox.", precio: 10.99, agotado: false },
  "queso-tierno-con-ajo-negro": { formato: "250 g aprox.", precio: 11.99, agotado: false },
  "queso-curueno-pata-de-mulo-curado": { formato: "250 g aprox.", precio: 8.5, agotado: false },
  "caldereta-de-ternera-tradicional": { formato: "400 g", precio: 12.99, agotado: false },
  "albondigas-de-ternera-en-salsa-de-verduras": { formato: "400 g", precio: 12.99, agotado: false },
  "albondigas-de-ternera-en-salsa-de-tomate": { formato: "400 g", precio: 12.99, agotado: false },
  "pimiento-entrecallao": { formato: "660 g", precio: 8.99, agotado: false },
  "pimiento-morron-asado": { formato: "290 g", precio: 8.1, agotado: false },
  "escalivada-tradicional": { formato: "290 g", precio: 8.1, agotado: false },
  "pisto-de-verduras-casero": { formato: "290 g", precio: 6.5, agotado: false },
  "puerro-al-natural": { formato: "660 g", precio: 7.99, agotado: false },
  "tacos-de-puerro-en-vinagreta-silvestre": { formato: "660 g", precio: 6.99, agotado: false },
  "tomate-frito-natural": { formato: "290 g", precio: 4.99, agotado: false },
  "tomate-natural-triturado": { formato: "290 g", precio: 4.5, agotado: false },
  "salsa-picante-la-fragua": { formato: "100 ml", precio: 7.5, agotado: false },
  "crema-de-puerro-calabacin-y-manzana": { formato: "1 L", precio: 6.99, agotado: false },
  "crema-de-calabaza-zanahoria-y-jengibre": { formato: "1 L", precio: 6.99, agotado: false },
  "cocido-tradicional-leones": { formato: "", precio: 9.99, agotado: false },
  "lentejas-terracampinas": { formato: "340 g", precio: 4.7, agotado: false },
  "garbanzos-con-setas": { formato: "340 g", precio: 5.5, agotado: false },
  "chocolate-negro-80-con-almendras": { formato: "200 g", precio: 7.5, agotado: false },
  "chocolate-negro-80-con-miel": { formato: "200 g", precio: 7.5, agotado: false },
  "chocolate-negro-75-con-frutos-rojos": { formato: "150 g", precio: 6.99, agotado: false },
  "chocolate-extrafino-con-leche-y-almendras-enteras": { formato: "200 g", precio: 7.5, agotado: false },
  "chocolate-3-sabores": { formato: "200 g", precio: 7.5, agotado: false },
  "chocolate-a-la-taza-familiar": { formato: "300 g", precio: 6.6, agotado: false },
  "turron-de-leche": { formato: "200 g", precio: 7.5, agotado: false },
  "lata-aove-5l": { formato: "5 L", precio: 32.6, agotado: false },
  "lata-aove-3l": { formato: "3 L", precio: 21.55, agotado: false },
  "lata-aove-250ml": { formato: "250 ml", precio: 3.85, agotado: false },
  "lata-aove-espana-100ml": { formato: "100 ml", precio: 2.6, agotado: false },
  "lata-aove-extremadura-100ml": { formato: "100 ml", precio: 2.6, agotado: false },
  "hummus-con-aove": { formato: "180 g", precio: 3.6, agotado: false },
  "salsa-brava": { formato: "250 g", precio: 4.8, agotado: false },
  "crema-de-queso-de-cabra-con-cebolla-caramelizada": { formato: "120 g", precio: 3.6, agotado: false },
  "pate-de-cangrejo": { formato: "120 g", precio: 3.6, agotado: false },
  "crema-de-queso-azul-con-trufa": { formato: "120 g", precio: 3.6, agotado: false },
  "acondicionador-capilar-aove": { formato: "250 ml", precio: 6.5, agotado: false },
  "cerveza-artesana-aceituna": { formato: "330 ml", precio: 2.5, agotado: false },
  "vinagre-de-jerez-100-ml": { formato: "100 ml", precio: 1.9, agotado: false },
  "biberon-de-aove-rojo": { formato: "300 ml", precio: 5.2, agotado: false },
  "biberon-de-aove-verde": { formato: "300 ml", precio: 5.25, agotado: false },
  "biberon-de-aove-amarillo": { formato: "300 ml", precio: 4.99, agotado: false },
  "aceite-de-oliva-virgen-extra-botella-cuadrada": { formato: "100 ml", precio: 2.4, agotado: false },
  "aceite-de-oliva-virgen-extra-botella-de-vidrio": { formato: "250 ml", precio: 3.5, agotado: false },
  "aceite-de-oliva-virgen-extra-manzanilla-cacerena": { formato: "250 ml", precio: 5.7, agotado: false },
  "vinagre-de-jerez": { formato: "250 ml", precio: 3.2, agotado: false },
  "crema-balsamica-con-sabor-a-higo": { formato: "150 ml", precio: 3.99, agotado: false },
  "condimento-de-vinagre-balsamico-con-higo": { formato: "250 ml", precio: 3.99, agotado: false },
  "condimento-de-vinagre-balsamico-con-miel": { formato: "250 ml", precio: 3.99, agotado: false },
  "condimento-de-trufa": { formato: "250 ml", precio: 6.99, agotado: false },
  "condimento-de-boletus-edulis": { formato: "250 ml", precio: 3.99, agotado: false },
  "condimento-de-romero-y-pimienta": { formato: "250 ml", precio: 7.99, agotado: false },
  "escamas-de-pimenton-dulce": { formato: "25 g", precio: 3.5, agotado: false },
  "molinillo-de-sal-rosa-del-himalaya": { formato: "100 g", precio: 3.5, agotado: false },
  "pack-de-sales-condimentadas": { formato: "60 g", precio: 6.99, agotado: false },
  "mayonesa-de-trufa": { formato: "115 g", precio: 5.99, agotado: false },
  "crema-de-boletus-y-trufa": { formato: "180 g", precio: 5.1, agotado: false },
  "crema-de-pimientos-y-aceitunas": { formato: "180 g", precio: 3.99, agotado: false },
  "crema-de-queso-torta-extremena": { formato: "120 g", precio: 3.99, agotado: false },
  "pack-de-3-cremas-de-queso": { formato: "", precio: 10.7, agotado: false },
  "pesto": { formato: "180 g", precio: 4.75, agotado: false },
  "pate-de-ciervo-al-pedro-ximenez": { formato: "120 g", precio: 3.6, agotado: false },
  "pate-de-faisan-con-trufas": { formato: "120 g", precio: 3.6, agotado: false },
  "pate-de-iberico-con-cerezas": { formato: "120 g", precio: 3.8, agotado: false },
  "pate-iberico-al-pimenton-con-aove": { formato: "120 g", precio: 3.5, agotado: false },
  "pate-de-secreto-iberico": { formato: "120 g", precio: 3.5, agotado: false },
  "pate-de-morcilla-con-pinones": { formato: "120 g", precio: 3.5, agotado: false },
  "pate-de-langosta": { formato: "120 g", precio: 3.5, agotado: false },
  "pate-de-bonito-con-piquillos": { formato: "120 g", precio: 3.5, agotado: false },
  "pate-de-pulpo-a-la-gallega": { formato: "120 g", precio: 3.5, agotado: false },
  "aceituna-campo-real": { formato: "325 g", precio: 4.99, agotado: false },
  "aceituna-manzanilla-partida-al-pimenton": { formato: "200 g", precio: 4.99, agotado: false },
  "aceituna-gordal-rellena-de-jalapeno": { formato: "180 g", precio: 5.5, agotado: false },
  "piparras-con-aove": { formato: "345 g", precio: 4.99, agotado: false },
  "pimientos-rellenos-de-jamon": { formato: "300 g", precio: 7.99, agotado: false },
  "carrilleras-de-cerdo": { formato: "300 g", precio: 9.9, agotado: false },
  "morcilla-patatera": { formato: "280 g", precio: 5.4, agotado: false },
  "queso-de-oveja-con-aceite": { formato: "200 g", precio: 9.8, agotado: false },
  "cebolla-caramelizada-al-vinagre-de-jerez": { formato: "220 g", precio: 4.7, agotado: false },
  "mermelada-de-pimiento-asado": { formato: "250 g", precio: 5.99, agotado: false },
  "mermelada-de-manzana-con-canela": { formato: "210 g", precio: 5.99, agotado: false },
  "mermelada-de-mango-con-cava": { formato: "210 g", precio: 5.99, agotado: false },
  "reganas-con-aove": { formato: "125 g", precio: 1.99, agotado: false },
  "polvorones-de-almendra": { formato: "320 g", precio: 5.99, agotado: false },
  "polvorones-de-pistacho": { formato: "320 g", precio: 6.7, agotado: false },
  "galletas-de-chocolate-con-aove": { formato: "140 g", precio: 5.99, agotado: false },
  "miel-de-azahar": { formato: "300 g", precio: 5.5, agotado: false },
  "miel-de-romero": { formato: "300 g", precio: 5.5, agotado: false },
  "serum-facial-regenerador-antioxidante": { formato: "30 ml", precio: 11.2, agotado: false },
  "crema-hidronutritiva-facial-24-h": { formato: "50 ml", precio: 10.99, agotado: false },
  "crema-regeneradora-intensiva": { formato: "250 ml", precio: 19.9, agotado: false },
  "crema-facial-nutritiva-cbd": { formato: "50 ml", precio: 16.99, agotado: false },
  "contorno-de-ojos-cbd": { formato: "20 ml", precio: 10.7, agotado: false },
  "aceite-calmante-cbd": { formato: "10 ml", precio: 15.99, agotado: false },
  "aceite-reparador-de-noche": { formato: "50 ml", precio: 12.9, agotado: false },
  "aceite-milagroso": { formato: "60 ml", precio: 14.99, agotado: false },
  "balsamo-desmaquillante-rostro-y-ojos": { formato: "85 g", precio: 10.6, agotado: false },
  "mascarilla-facial-hidratante-reparadora": { formato: "40 ml", precio: 4.8, agotado: false },
  "crema-hidratante-de-miel": { formato: "360 ml", precio: 6.5, agotado: false },
  "gel-de-bano-de-miel": { formato: "500 ml", precio: 5.99, agotado: false },
  "aceite-gel-de-bano-de-higo": { formato: "250 ml", precio: 7.5, agotado: false },
  "champu-suave-natural-edition": { formato: "250 ml", precio: 5.2, agotado: false },
  "balsamo-labial-de-cereza": { formato: "10 g", precio: 4.9, agotado: false },
  "balsamo-reparador-de-labios-y-nariz": { formato: "15 ml", precio: 3.99, agotado: false },
  "jabon-de-manos-exfoliante-botanica": { formato: "500 ml", precio: 15.9, agotado: false },
  "jabon-al-aceite-de-oliva": { formato: "300 g", precio: 3.5, agotado: false },
  "jabon-al-aceite-de-oliva-plisado": { formato: "20 g", precio: 1, agotado: false },
  "pack-de-4-jabones-artesanos": { formato: "160 g", precio: 5.8, agotado: false },
  "box-s-campo": { formato: "", precio: 25.2, agotado: false },
  "cesta-s-picoteo": { formato: "", precio: 29.6, agotado: false },
  "cesta-m-seleccion": { formato: "", precio: 35.65, agotado: false },
  "cesta-cosmetica-de-miel": { formato: "", precio: 24.7, agotado: false }
};

const REGLAS_IMAGEN = [
  { match: /chorizo.*loncheado/, img: "img/sobre_chorizo.webp" },
  { match: /salchichon.*loncheado/, img: "img/salchichon_sobre.webp" },
  { match: /lomo.*loncheado/, img: "img/sobre_lomo.webp" },
  { match: /pardevalles/, img: "img/pardevalles_alvarin.webp" },
  { match: /pate\b/, img: "" },
  { match: /balsamo|serum|contorno|crema facial|champu|mascarilla|gel de bano|jabon|cosmetica/, img: "" },
  { match: /aceituna|piparras|reganas|mermelada|cebolla caramelizada/, img: "" },
  { match: /cesta|box s/, img: "" }
];

const RESUMEN_FAMILIA = {
  cecinas: "Curación tradicional con el carácter de la despensa leonesa.",
  embutidos: "Elaboración chacinera tradicional, ideal para tabla o cocina.",
  vinos: "Selección de bodega para acompañar carnes, quesos y aperitivos.",
  mieles: "Miel de origen natural, pensada para quesos, tostadas o infusiones.",
  quesos: "Queso artesano de sabor marcado, mejor a temperatura ambiente.",
  conservas: "Listo para abrir o calentar y resolver una comida sin complicaciones.",
  dulces: "Dulce de obrador para sobremesa, café o lote de regalo.",
  "la-chinata": "Especialidad de La Chinata (Plasencia) para despensa, aperitivo o cuidado personal."
};

const slugCatalogo = texto => String(texto || "")
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/\s+/g, "-")
  .replace(/[^a-z0-9-]/g, "")
  .replace(/-+/g, "-")
  .replace(/^-|-$/g, "");

function normalizarTextoCatalogo(txt) {
  return String(txt || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function resolverImagenProducto(nombre, slugId) {
  if (nombre && Object.prototype.hasOwnProperty.call(IMAGENES_CATALOGO, nombre)) return IMAGENES_CATALOGO[nombre];
  if (slugId && ALIAS_SLUG_CATALOGO[slugId]) {
    const alias = ALIAS_SLUG_CATALOGO[slugId];
    if (IMAGENES_CATALOGO[alias]) return IMAGENES_CATALOGO[alias];
  }
  const norm = normalizarTextoCatalogo(nombre);
  const regla = REGLAS_IMAGEN.find(r => r.match.test(norm));
  return regla ? regla.img : "";
}

function resolverDescripcionCatalogo(nombre, marca, variedad) {
  const cestas = {
    "box-s-campo": "Incluye Aceite de oliva virgen extra en lata (250 ml), Crema de queso de cabra y cebolla caramelizada con aceite de oliva virgen extra (120 g), Pimientos asados en almíbar (220 g), Miel de azahar (300 g) y Paté de perdiz (120 g).",
    "cesta-s-picoteo": "Incluye Aceite de oliva virgen extra en lata (500 ml), Tomates secos al sol en aceite de oliva virgen extra (220 g), Picos con aceite de oliva virgen extra (125 g), Miel de romero (300 g), Mermelada de aceitunas verdes (250 g) y Crema de aceitunas verdes (180 g).",
    "cesta-m-seleccion": "Incluye Aceite de oliva virgen extra con sabor a limón (250 ml), Vinagre de Jerez D.O. (250 ml), Aceite de oliva virgen extra Selección (500 ml), Picos con aceite de oliva virgen extra (125 g), Aceite de oliva virgen extra con sabor a pimienta (250 ml), Copos de sal marina con sabor a chile (165 g), Crema de setas comestible (180 g) y Crema de pimiento rojo y berenjena (180 g).",
    "cesta-cosmetica-de-miel": "Incluye Bálsamo protector de labios Miel SPF15, Crema de manos y uñas Miel, Crema corporal Miel y Gel de ducha Miel."
  };
  const id = slugCatalogo(nombre);
  if (Object.prototype.hasOwnProperty.call(cestas, id)) return cestas[id];
  if (marca && marca.texto) return marca.texto;
  const base = RESUMEN_FAMILIA[variedad.id] || variedad.resumen || "";
  return base ? `${nombre}. ${base}` : nombre;
}

const CATALOGO = Object.create(null);
for (const variedad of VARIEDADES_CATALOGO) {
  for (const marca of variedad.marcas || []) {
    for (const grupo of marca.grupos || [{ productos: marca.productos || [] }]) {
      for (const nombre of grupo.productos || []) {
        const id = slugCatalogo(nombre);
        if (CATALOGO[id]) throw new Error(`Slug duplicado: ${id}`);
        const meta = PRECIOS_Y_STOCK[id] || {};
        CATALOGO[id] = {
          id,
          nombre,
          categoria: variedad.id,
          proveedor: marca.nombre,
          formato: meta.formato || "",
          precio: typeof meta.precio === "number" ? meta.precio : null,
          agotado: Boolean(meta.agotado),
          imagen: resolverImagenProducto(nombre, id),
          descripcion: resolverDescripcionCatalogo(nombre, marca, variedad),
          stripeUrl: "",
          stripePriceId: ""
        };
      }
    }
  }
}

const CLAVE_CARRITO = "cazurra_carrito";
function leerCarrito() {
  const guardado = localStorage.getItem(CLAVE_CARRITO);
  const carrito = guardado === null ? [] : JSON.parse(guardado);
  if (!Array.isArray(carrito)) throw new Error("Formato de carrito inválido");
  return carrito;
}
function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}
function obtenerCarrito() {
  return leerCarrito();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CATALOGO };
}