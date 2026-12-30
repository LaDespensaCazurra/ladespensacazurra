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
      { nombre: "Embutidos Palazuelo",
        origen: "Villaquejida (León)",
        texto: "Empresa familiar del sur de León dedicada a la elaboración de embutidos y salazones desde hace generaciones. Cría su propio ganado y elabora de forma artesanal.",
        productos: ["Cecina de wagyu loncheada", "Cecina de toro de lidia loncheada", "Cecina de vacuno loncheada"] },
      { nombre: "Cárnicas Marcelo",
        productos: ["Cecina de Angus"] }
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
      { nombre: "Embutidos Palazuelo",
        origen: "Villaquejida (León)",
        texto: "Empresa familiar del sur de León dedicada a la elaboración de embutidos y salazones desde hace generaciones. Cría su propio ganado y elabora de forma artesanal.",
        grupos: [
          { titulo: "Chorizo y salchichón", productos: ["Chorizo de herradura dulce", "Chorizo de herradura picante", "Chorizo extra loncheado", "Salchichón loncheado"] },
          { titulo: "Jamón, lomo y panceta", productos: ["Centro de jamón", "Jamón ibérico loncheado", "Jamón serrano reserva", "Lomo curado", "Lomo loncheado", "Panceta curada"] },
          { titulo: "Adobados y especialidades", productos: ["Costilla adobada", "Lengua curada de vaca loncheada", "Callos de búfalo", "Morcilla curada", "Morcilla de ciervo", "Morcilla en tarro"] }
        ] },
      { nombre: "Ribera Real",
        origen: "León",
        productos: ["Botillo de León"] }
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
      { nombre: "Pardevalles",
        origen: "Valdevimbre (León) · D.O. León",
        texto: "Bodega familiar fundada en 1949 por Rafael Alonso y llevada hoy por la segunda y la tercera generación. Fue una de las impulsoras de la D.O. León y trabaja 38 hectáreas de viñedo propio de prieto picudo y albarín. Sus barricas descansan en una cueva de más de 300 años.",
        productos: ["Pardevalles Albarín 2025 (blanco)"] },
      { nombre: "Isabelino",
        origen: "Bodega Reina de Castilla · D.O. Rueda",
        texto: "Verdejo de Rueda, elaborado al 100 % con esta uva: un blanco fresco, con buena acidez y muy aromático.",
        productos: ["Isabelino Verdejo 2025"] },
      { nombre: "Cuatro Pasos",
        origen: "Cacabelos (León) · D.O. Bierzo",
        texto: "Proyecto en el Bierzo de Bodegas Martín Códax, conocida por sus albariños de Rías Baixas, con bodega en el centro histórico de Cacabelos. Su tinto, 100 % mencía, nace de viñas de unos 80 años plantadas en suelos de pizarra en cuatro pueblos: Otero, Hornija, Corullón y Valtuille. El nombre viene de unas huellas de oso que aparecieron en una de sus viñas.",
        productos: ["Cuatro Pasos Mencía (tinto)"] },
      { nombre: "Los Prietos",
        origen: "Valdevimbre (León)",
        texto: "Destilería fundada en 1944 y llevada por tres generaciones de la misma familia, especializada en aguardientes y licores. Su vermut se elabora con uva prieto picudo de la zona.",
        productos: ["Aguardiente (40º)", "Licor de hierbas (30º)", "Crema de orujo (15º)", "Licor de café (30º)", "Vermut (15º)"] }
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
    marcas: [ { nombre: "Miel La Cazurra", origen: "Montaña de León", productos: ["Miel de montaña", "Miel de bosque", "Miel de zarzamora", "Miel multifloral", "Pack de 3 mieles"] } ]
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
      { nombre: "Zarandiel",
        origen: "Valle del Curueño (León)",
        texto: "Quesería artesana que desde 2015 elabora sus quesos solo con la leche de su propio rebaño de ovejas. Fue pionera en León con los quesos de oveja de pasta blanda y corteza de Penicillium, al estilo del camembert y el brie, que normalmente se hacen con leche de vaca o de cabra.",
        productos: ["Queso Curueño (pata de mulo) mantecoso", "Queso Llágano cremoso de oveja", "Queso semicurado de oveja", "Crema de queso de oveja"] },
      { nombre: "Marqués de Mendiola",
        origen: "Ciempozuelos (Madrid)",
        texto: "Quesería artesana de una finca familiar en el Parque Regional del Sureste, que elabora sus quesos con la leche de su propio rebaño de ovejas y acumula numerosos premios.",
        productos: ["Queso añejo artesano de oveja", "Queso curado en manteca ibérica", "Queso curado con aceite de oliva virgen extra", "Queso tierno con trufa", "Queso tierno con pistachos", "Queso tierno con ajo negro"] }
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
      { nombre: "La Huerta del Fresno",
        origen: "Fresno de la Vega (León)",
        texto: "Empresa familiar de Fresno de la Vega, el pueblo al que llaman «el huerto de León», famoso por su pimiento morrón. Cultiva sus propias fincas y elabora conservas de forma artesana, sin aditivos artificiales, envasadas y etiquetadas a mano. En 2022 fue elegida Productor Leonés del año por la Academia Leonesa de Gastronomía.",
        grupos: [
          { titulo: "Verduras", productos: ["Pimiento Entrecallao", "Pimiento morrón asado", "Escalivada tradicional", "Pisto de verduras casero", "Puerro al natural", "Tacos de puerro en vinagreta silvestre"] },
          { titulo: "Salsas y cremas", productos: ["Tomate frito natural", "Tomate natural triturado", "Salsa picante La Fragua", "Crema de puerro, calabacín y manzana", "Crema de calabaza, zanahoria y jengibre"] },
          { titulo: "Platos de cuchara", productos: ["Cocido tradicional leonés", "Lentejas terracampinas", "Garbanzos con setas"] }
        ] },
      { nombre: "Tu Ternera en Casa",
        origen: "Montaña leonesa",
        texto: "Aída y David son ganaderos: crían terneros de raza Parda de Montaña en extensivo en la montaña leonesa y con su carne cocinan platos tradicionales en conserva.",
        productos: ["Caldereta de ternera tradicional", "Albóndigas de ternera en salsa de verduras", "Albóndigas de ternera en salsa de tomate"] }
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
      { nombre: "Chocolates Santocildes",
        origen: "Castrocontrigo (León)",
        texto: "Familia de chocolateros con más de cien años de historia, que va ya por la quinta generación. Elaboran su chocolate de forma natural y sin aditivos, y su chocolate negro del 80 % es uno de los más reconocidos.",
        productos: ["Chocolate negro 80 % con almendras", "Chocolate negro 80 % con miel", "Chocolate negro 75 % con frutos rojos", "Chocolate extrafino con leche y almendras enteras", "Chocolate 3 sabores", "Chocolate a la taza familiar", "Turrón de leche"] }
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
      { nombre: "La Chinata",
        origen: "Plasencia (Cáceres)",
        grupos: [
          { titulo: "Aceites, vinagres y condimentos", productos: ["Biberón de AOVE rojo", "Biberón de AOVE verde", "Biberón de AOVE amarillo", "Aceite de oliva virgen extra, botella cuadrada", "Aceite de oliva virgen extra, botella de vidrio", "Aceite de oliva virgen extra Manzanilla Cacereña", "Vinagre de Jerez", "Crema balsámica con sabor a higo", "Condimento de vinagre balsámico con higo", "Condimento de vinagre balsámico con miel", "Condimento de trufa", "Condimento de boletus edulis", "Condimento de romero y pimienta", "Escamas de pimentón dulce", "Molinillo de sal rosa del Himalaya", "Pack de sales condimentadas", "Mayonesa de trufa"] },
          { titulo: "Patés y cremas para untar", productos: ["Crema de boletus y trufa", "Crema de pimientos y aceitunas", "Crema de queso Torta Extremeña", "Pack de 3 cremas de queso", "Pesto", "Paté de ciervo al Pedro Ximénez", "Paté de faisán con trufas", "Paté de ibérico con cerezas", "Paté ibérico al pimentón con AOVE", "Paté de secreto ibérico", "Paté de morcilla con piñones", "Paté de langosta", "Paté de bonito con piquillos", "Paté de pulpo a la gallega"] },
          { titulo: "Aperitivos y conservas", productos: ["Aceituna Campo Real", "Aceituna manzanilla partida al pimentón", "Aceituna gordal rellena de jalapeño", "Piparras con AOVE", "Pimientos rellenos de jamón", "Carrilleras de cerdo", "Morcilla patatera", "Queso de oveja con aceite", "Cebolla caramelizada al vinagre de Jerez", "Mermelada de pimiento asado", "Mermelada de manzana con canela", "Mermelada de mango con cava", "Regañás con AOVE"] },
          { titulo: "Dulces y mieles", productos: ["Polvorones de almendra", "Polvorones de pistacho", "Galletas de chocolate con AOVE", "Miel de azahar", "Miel de romero"] },
          { titulo: "Cosmética natural", productos: ["Sérum facial regenerador antioxidante", "Crema hidronutritiva facial 24 h", "Crema regeneradora intensiva", "Crema facial nutritiva CBD", "Contorno de ojos CBD", "Aceite calmante CBD", "Aceite reparador de noche", "Aceite milagroso", "Bálsamo desmaquillante rostro y ojos", "Mascarilla facial hidratante reparadora", "Crema hidratante de miel", "Gel de baño de miel", "Aceite gel de baño de higo", "Champú suave Natural Edition", "Bálsamo labial de cereza", "Bálsamo reparador de labios y nariz", "Jabón de manos exfoliante Botánica", "Jabón al aceite de oliva", "Jabón al aceite de oliva plisado", "Pack de 4 jabones artesanos"] },
          { titulo: "Cestas y lotes", productos: ["Box S Campo", "Cesta S Picoteo", "Cesta M Selección", "Cesta cosmética de miel"] }
        ] }
    ]
  }
];

const IMAGENES_CATALOGO = {
  "Cecina de wagyu loncheada": "img/cecina_wagyu.jpg",
  "Cecina de toro de lidia loncheada": "img/cecina_toro_lidia.png",
  "Cecina de vacuno loncheada": "img/cecina_vacuno.jpg",
  "Cecina de Angus": "img/cecina_angus.png",
  "Chorizo de herradura dulce": "img/chorizo_herradura_dulce.png",
  "Chorizo de herradura picante": "img/chorizo_picante_herradura.png",
  "Chorizo extra loncheado": "img/sobre_chorizo.png",
  "Salchichón loncheado": "img/salchichon_sobre.png",
  "Centro de jamón": "img/centro_jamon.png",
  "Jamón ibérico loncheado": "img/sobre_jamon_iberico.jpg",
  "Jamón serrano reserva": "img/sobre_jamon_serrano_reserva.jpg",
  "Lomo curado": "img/lomo_curado.png",
  "Lomo loncheado": "img/sobre_lomo.png",
  "Panceta curada": "img/panceta_curada.png",
  "Costilla adobada": "img/costilla_adobada.png",
  "Lengua curada de vaca loncheada": "img/sobre_lengua_vaca.png",
  "Callos de búfalo": "img/callos_bufalo.jpg",
  "Morcilla curada": "img/morcilla_curada.png",
  "Morcilla de ciervo": "img/morcilla_ciervo.png",
  "Botillo de León": "img/botillo_leon.png"
};

const slugCatalogo = texto => texto.toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/\s+/g, "-")
  .replace(/[^a-z0-9-]/g, "")
  .replace(/-+/g, "-")
  .replace(/^-|-$/g, "");

const CATALOGO = Object.create(null);
for (const variedad of VARIEDADES_CATALOGO) {
  for (const marca of variedad.marcas || []) {
    for (const grupo of marca.grupos || [{ productos: marca.productos || [] }]) {
      for (const nombre of grupo.productos) {
        const id = slugCatalogo(nombre);
        if (CATALOGO[id]) throw new Error(`Slug duplicado: ${id}`);
        CATALOGO[id] = {
          nombre,
          proveedor: marca.nombre,
          precio: null, // TODO: precio
          imagen: IMAGENES_CATALOGO[nombre] || "", // TODO: imagen si no está disponible
          descripcion: marca.texto || variedad.resumen,
          stripeUrl: "", // TODO: URL de Stripe
          stripePriceId: "" // TODO: identificador de Stripe
        };
      }
    }
  }
}

const CLAVE_CARRITO = "carrito_despensa";
function leerCarrito() {
  const guardado = localStorage.getItem(CLAVE_CARRITO);
  const carrito = guardado === null ? [] : JSON.parse(guardado);
  if (!Array.isArray(carrito) || !carrito.every(item =>
    item && typeof item.id === "string" && Number.isSafeInteger(item.cantidad) && item.cantidad > 0
  )) throw new Error("Formato de carrito inválido");
  return carrito;
}
function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}
