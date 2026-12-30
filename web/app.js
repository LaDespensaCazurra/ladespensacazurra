 /* ============================================================
   EDITA AQUÍ: este es el ÚNICO archivo que necesitas tocar.
   Todos los textos de las tres páginas salen de aquí.
   Cambia lo que va entre comillas y guarda.
   ============================================================ */

const TIENDA = {
  nombre: "La Despensa Cazurra",
  logo: "img/logo.png",
  fotoTienda: "img/tienda.jpg",
  logoNombre: "",                   // vacío = se escribe el nombre en texto (evita el texto "Logo")
  logoNombreOscuro: "",             // vacío = se escribe el nombre en texto en el cartel de portada
  lema: "Productos gourmet de León\nDesde 2026",
  intro: "Cecinas, embutidos, vinos, mieles y quesos de León, elegidos con cariño y a un paso de casa, en Fuenlabrada.",
  subProductos: "Productos leoneses y una selección de fuera, para llevar a casa o para regalar.",
  subCazurros: "Cinco productos que nos encantan, de productores de León y de muy cerca.",
  sobre: "En La Despensa Cazurra reunimos lo mejor de la despensa leonesa en pleno Fuenlabrada: cecinas, embutidos, vinos, mieles y quesos de León, para que llevarte a casa el sabor de la tierra sea tan fácil como cruzar la puerta.",

  /* ---------- Dónde estamos ---------- */
  direccion: "Calle Barcelona, 2 · 28945 Fuenlabrada (Madrid)",
  ubicacion: { lat: 40.294019, lng: -3.792319 },
  mapaImagen: "img/mapa.jpg",
  horario: [
    ["Lunes a viernes", "10:00-14:00 y 16:30-20:30"],
    ["Sábados y domingos", "10:00-14:00"]
  ],

  transporte: {
    tren: [
      { nombre: "La Serna (Cercanías C-5)", detalle: "unos 5 min a pie" }
    ],
    metro: [
      { nombre: "Parque de los Estados (línea 12, MetroSur)", detalle: "unos 15 min a pie" },
      { nombre: "Fuenlabrada Central (línea 12 y Cercanías C-5)", detalle: "unos 20 min a pie" }
    ],
    autobus: [
      { nombre: "Av. España - Barcelona", distancia: "a unos 70 m", numero: "12526", lineas: "493 (interurbano) y 2 (urbano)" },
      { nombre: "Av. España - Valencia", distancia: "a unos 90 m", numero: "07762", lineas: "493 (interurbano) y 3 (urbano)" },
      { nombre: "Av. España - Leganés", distancia: "a unos 115 m", numero: "12791", lineas: "5 (urbano)" },
      { nombre: "Leganés - Centro de Salud Mental", distancia: "", numero: "07755 y 07754", lineas: "468, 491, 497 y 498" }
    ],
    nota: "Líneas y horarios orientativos: compruébalos en crtm.es antes de viajar."
  },

  /* ---------- Contacto ---------- */
  telefono: "641 23 53 54",
  whatsapp: "34641235354",
  email: "info@ladespensacazurra.com",
  instagram: "https://www.instagram.com/ladespensacazurra/",
  facebook: "",
  formularioUrl: "",
  privacidad: "Acepto que La Despensa Cazurra use mis datos solo para responder a mi consulta.",
  ventaOnline: false
};

const LEGAL = {
  titular: "FAMA Reyes Servicios Inmobiliarios S.L.",
  nif: "B83921064",
  domicilio: "Calle Barcelona, 2, 28945 Fuenlabrada (Madrid)",
  registro: "",
  actualizado: "diciembre de 2026"
};

const VARIEDADES = [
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
        productos: ["Cecina de wagyu loncheada", "Cecina de toro de lidia loncheada", "Cecina de vacuno loncheada"]
      },
      {
        nombre: "Cárnicas Marcelo",
        productos: ["Cecina de Angus"]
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
        grupos: [
          { titulo: "Chorizo y salchichón", productos: ["Chorizo de herradura dulce", "Chorizo de herradura picante", "Chorizo extra loncheado", "Salchichón loncheado"] },
          { titulo: "Jamón, lomo y panceta", productos: ["Centro de jamón", "Jamón ibérico loncheado", "Jamón serrano reserva", "Lomo curado", "Lomo loncheado", "Panceta curada"] },
          { titulo: "Adobados y especialidades", productos: ["Costilla adobada", "Lengua curada de vaca loncheada", "Callos de búfalo", "Morcilla curada", "Morcilla de ciervo", "Morcilla en tarro"] }
        ]
      },
      {
        nombre: "Ribera Real",
        origen: "León",
        productos: ["Botillo de León"]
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
    marcas: [{ nombre: "Miel La Cazurra", origen: "Montaña de León", productos: ["Miel de montaña", "Miel de bosque", "Miel de zarzamora", "Miel multifloral", "Pack de 3 mieles"] }]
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
        productos: ["Queso Curueño (pata de mulo) mantecoso", "Queso Llágano cremoso de oveja", "Queso semicurado de oveja", "Crema de queso de oveja"]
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
          { titulo: "Aceites, vinagres y condimentos", productos: ["Biberón de AOVE rojo", "Biberón de AOVE verde", "Biberón de AOVE amarillo", "Aceite de oliva virgen extra, botella cuadrada", "Aceite de oliva virgen extra, botella de vidrio", "Aceite de oliva virgen extra Manzanilla Cacereña", "Vinagre de Jerez", "Crema balsámica con sabor a higo", "Condimento de vinagre balsámico con higo", "Condimento de vinagre balsámico con miel", "Condimento de trufa", "Condimento de boletus edulis", "Condimento de romero y pimienta", "Escamas de pimentón dulce", "Molinillo de sal rosa del Himalaya", "Pack de sales condimentadas", "Mayonesa de trufa"] },
          { titulo: "Patés y cremas para untar", productos: ["Crema de boletus y trufa", "Crema de pimientos y aceitunas", "Crema de queso Torta Extremeña", "Pack de 3 cremas de queso", "Pesto", "Paté de ciervo al Pedro Ximénez", "Paté de faisán con trufas", "Paté de ibérico con cerezas", "Paté ibérico al pimentón con AOVE", "Paté de secreto ibérico", "Paté de morcilla con piñones", "Paté de langosta", "Paté de bonito con piquillos", "Paté de pulpo a la gallega"] },
          { titulo: "Aperitivos y conservas", productos: ["Aceituna Campo Real", "Aceituna manzanilla partida al pimentón", "Aceituna gordal rellena de jalapeño", "Piparras con AOVE", "Pimientos rellenos de jamón", "Carrilleras de cerdo", "Morcilla patatera", "Queso de oveja con aceite", "Cebolla caramelizada al vinagre de Jerez", "Mermelada de pimiento asado", "Mermelada de manzana con canela", "Mermelada de mango con cava", "Regañás con AOVE"] },
          { titulo: "Dulces y mieles", productos: ["Polvorones de almendra", "Polvorones de pistacho", "Galletas de chocolate con AOVE", "Miel de azahar", "Miel de romero"] },
          { titulo: "Cosmética natural", productos: ["Sérum facial regenerador antioxidante", "Crema hidronutritiva facial 24 h", "Crema regeneradora intensiva", "Crema facial nutritiva CBD", "Contorno de ojos CBD", "Aceite calmante CBD", "Aceite reparador de noche", "Aceite milagroso", "Bálsamo desmaquillante rostro y ojos", "Mascarilla facial hidratante reparadora", "Crema hidratante de miel", "Gel de baño de miel", "Aceite gel de baño de higo", "Champú suave Natural Edition", "Bálsamo labial de cereza", "Bálsamo reparador de labios y nariz", "Jabón de manos exfoliante Botánica", "Jabón al aceite de oliva", "Jabón al aceite de oliva plisado", "Pack de 4 jabones artesanos"] },
          { titulo: "Cestas y lotes", productos: ["Box S Campo", "Cesta S Picoteo", "Cesta M Selección", "Cesta cosmética de miel"] }
        ]
      }
    ]
  }
];

function slug(texto) {
  if (!texto) return "";
  const s = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  const alias = {
    "cecina-wagyu-loncheada": "cecina-wagyu",
    "cecina-de-wagyu": "cecina-wagyu",
    "cecina-toro-de-lidia-loncheada": "cecina-toro-lidia",
    "cecina-de-vacuno-loncheada": "cecina-vacuno",
    "cecina-de-angus": "cecina-angus",
    "chorizo-de-herradura-dulce": "chorizo-herradura-dulce",
    "chorizo-de-herradura-picante": "chorizo-herradura-picante",
    "sobre-chorizo": "chorizo-extra",
    "salchichon-loncheado": "salchichon",
    "jamon-iberico-loncheado": "jamon-iberico",
    "sobre-jamon-iberico": "jamon-iberico",
    "jamon-serrano-reserva": "jamon-serrano",
    "sobre-jamon-serrano-reserva": "jamon-serrano",
    "lomo-loncheado": "lomo",
    "sobre-lomo": "lomo",
    "panceta-curada": "panceta",
    "sobre-lengua-vaca": "lengua-vaca",
    "callos-bufalo": "callos-bufalo",
    "botillo-leon": "botillo",
    "pardevalles-albarin-2025": "pardevalles"
  };
  return alias[s] || s;
}

let CATALOGO = {};
async function cargarCatalogo() {
  if (window.location.protocol === "file:") return;
  try {
    const res = await fetch("productos.min.json");
    if (!res.ok) return;
    CATALOGO = await res.json();
  } catch (err) {
    console.warn("No se pudo cargar productos.min.json:", err.message);
  }
}
cargarCatalogo();

const NOSOTROS = {
  logo: {
    titulo: "Genarín, el santo que nunca fue santo",
    parrafos: [
      "Mira bien nuestro logo: un hombre, una botella en alto y una farola en la que apoyarse. No es un modelo cualquiera: es Genarín.",
      "Genaro Blanco, Genarín para toda León, era un pellejero aficionado al orujo y asiduo del Barrio Húmedo. En la madrugada del Jueves al Viernes Santo de 1929, el primer camión de la basura de la ciudad se lo llevó por delante junto a la muralla. Y ahí, justo ahí, empezó su leyenda.",
      "Desde entonces, cada Jueves Santo, miles de leoneses salen a la calle con la Cofradía de Nuestro Padre Genarín para despedirlo con una procesión pagana, con versos, humor y mucho orujo. Genarín va en su paso abrazado a una farola, botella en mano, y al llegar a la muralla un cofrade trepa para dejar la ofrenda de siempre: pan, queso, una naranja y una botella de orujo.",
      "¿Te suena? Es una despensa en miniatura. Por eso es nuestro santo: irreverente, entrañable y muy de la tierra, con la mesa siempre bien puesta."
    ]
  },
  nombre: {
    titulo: "Despensa de las de verdad. Cazurra de las de León.",
    parrafos: [
      "Una despensa es ese rincón de la casa donde se guarda lo mejor: el chorizo colgando, el queso en su punto, la miel, la botella para el día señalado. Eso queremos ser: la despensa de León, con la puerta abierta.",
      "¿Y lo de cazurra? Aquí viene lo bueno. Según el diccionario, un cazurro es alguien reservado y de pocas palabras, y también algo terco. Durante años, llamar cazurro a un leonés era casi un insulto, de esos que se ponen desde fuera. Pero León hizo lo que mejor sabe hacer: sonreír, darle la vuelta al apodo y plantarlo como bandera. Hoy se lleva con orgullo.",
      "Su origen exacto sigue sin estar del todo claro, y nos parece perfecto: algunos misterios, mejor con una tabla de embutidos delante."
    ],
    cita: "Cazurros de pocas palabras y mucho sabor."
  }
};

const CAZURROS = [
  { categoria: "cecinas", foto: "img/cazurros-cecinas.jpg", nombre: "Cecina de wagyu loncheada", marca: "Embutidos Palazuelo", detalle: "Cecina de vacuno de raza wagyu, muy veteada y jugosa, de una empresa familiar de Villaquejida (León)." },
  { categoria: "embutidos", foto: "img/cazurros-embutidos.jpg", nombre: "Chorizo de herradura, dulce o picante", marca: "Embutidos Palazuelo", detalle: "El chorizo leonés de toda la vida, elaborado de forma artesanal en el sur de León." },
  { categoria: "vinos", foto: "img/cazurros-vinos.jpg", nombre: "Cuatro Pasos Mencía", marca: "Cuatro Pasos", detalle: "Tinto D.O. Bierzo 100 % mencía, de viñas de unos 80 años plantadas en suelos de pizarra." },
  { categoria: "mieles", foto: "img/cazurros-mieles.jpg", nombre: "Miel de montaña", marca: "Miel La Cazurra", detalle: "Miel de la montaña de León, oscura e intensa, premiada con dos estrellas en los Great Taste Awards 2021." },
  { categoria: "quesos", foto: "img/cazurros-quesos.jpg", nombre: "Queso añejo artesano de oveja", marca: "Marqués de Mendiola", detalle: "Añejo de sabor intenso, de una quesería artesana y muy premiada que lo elabora con la leche de su propio rebaño de ovejas." }
];

const TITULOS = {
  variedades: { archivo: "img/ilus-variedades.svg", ancho: 358, alto: 54 },
  nosotros: { archivo: "img/ilus-nosotros.svg", ancho: 163, alto: 54 },
  cazurros: { archivo: "img/ilus-cazurros.svg", ancho: 569, alto: 54 },
  visitanos: { archivo: "img/ilus-visitanos.svg", ancho: 162, alto: 54 },
  donde: { archivo: "img/ilus-donde.svg", ancho: 260, alto: 54 },
  ayuda: { archivo: "img/ilus-ayuda.svg", ancho: 95, alto: 30 },
  productos: { archivo: "img/ilus-productos.svg", ancho: 356, alto: 54 }
};

/* ---------- Carrito (fuera de pintar para no duplicar listeners) ---------- */
const obtenerCarrito = () => JSON.parse(localStorage.getItem("cazurra_carrito") || "[]");
const guardarCarrito = (carrito) => localStorage.setItem("cazurra_carrito", JSON.stringify(carrito));
const formatoEuros = (n) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);

function actualizarContador() {
  const cantidad = obtenerCarrito().reduce((sum, item) => sum + (item.quantity || 0), 0);
  const contador = document.querySelector(".carrito-contador");
  if (contador) {
    contador.textContent = cantidad;
    contador.setAttribute("data-cantidad", cantidad);
  }
}

function agregarAlCarrito(priceId, nombre, precio, imagen, cantidad = 1) {
  const carrito = obtenerCarrito();
  const existente = carrito.find((item) => item.priceId === priceId);
  if (existente) existente.quantity += cantidad;
  else carrito.push({ priceId, name: nombre, price: precio, image: imagen, quantity: cantidad });
  guardarCarrito(carrito);
  actualizarContador();
  actualizarDrawer();
}

function quitarDelCarrito(priceId) {
  const carrito = obtenerCarrito().filter((item) => item.priceId !== priceId);
  guardarCarrito(carrito);
  actualizarContador();
  actualizarDrawer();
}

function cambiarCantidad(priceId, cantidad) {
  if (cantidad < 1) return quitarDelCarrito(priceId);
  const carrito = obtenerCarrito();
  const item = carrito.find((i) => i.priceId === priceId);
  if (item) {
    item.quantity = cantidad;
    guardarCarrito(carrito);
    actualizarContador();
    actualizarDrawer();
  }
}

function actualizarDrawer() {
  const carrito = obtenerCarrito();
  const contenido = document.getElementById("carrito-contenido");
  const subtotal = document.getElementById("carrito-subtotal");
  if (!contenido || !subtotal) return;

  if (!carrito.length) {
    contenido.innerHTML = '<div class="carrito-vacío">Tu carrito está vacío</div>';
    subtotal.textContent = formatoEuros(0);
    return;
  }

  const total = carrito.reduce((sum, item) => sum + item.price * item.quantity, 0);
  subtotal.textContent = formatoEuros(total);

  contenido.innerHTML = carrito.map((item) => `
    <div class="carrito-item">
      <div class="carrito-item-imagen">${item.image ? `<img src="${item.image}" alt="">` : "<span>Sin imagen</span>"}</div>
      <div class="carrito-item-info">
        <h3>${item.name}</h3>
        <p class="carrito-item-precio">${formatoEuros(item.price)}</p>
        <div class="carrito-item-controles">
          <button type="button" data-restar="${item.priceId}">−</button>
          <input type="number" data-cantidad-carrito="${item.priceId}" value="${item.quantity}" min="1" max="999">
          <button type="button" data-sumar="${item.priceId}">+</button>
        </div>
        <button type="button" class="carrito-eliminar" data-eliminar="${item.priceId}">Eliminar</button>
      </div>
    </div>
  `).join("");
}

let carritoEventosListos = false;
function engancharEventosCarritoGlobales() {
  if (carritoEventosListos) return;
  carritoEventosListos = true;

  const abrirCarrito = () => {
    document.getElementById("carrito-drawer")?.classList.add("abierto");
    document.getElementById("carrito-overlay")?.classList.add("visible");
    actualizarDrawer();
  };
  const cerrarCarrito = () => {
    document.getElementById("carrito-drawer")?.classList.remove("abierto");
    document.getElementById("carrito-overlay")?.classList.remove("visible");
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest("#carrito-toggle")) abrirCarrito();
    if (e.target.closest("#carrito-cerrar") || e.target.id === "carrito-overlay") cerrarCarrito();

    const cont = e.target.closest("#carrito-contenido");
    if (cont) {
      const restar = e.target.dataset.restar;
      const sumar = e.target.dataset.sumar;
      const eliminar = e.target.dataset.eliminar;
      if (restar) {
        const input = cont.querySelector(`input[data-cantidad-carrito="${restar}"]`);
        cambiarCantidad(restar, (parseInt(input?.value, 10) || 1) - 1);
      } else if (sumar) {
        const input = cont.querySelector(`input[data-cantidad-carrito="${sumar}"]`);
        cambiarCantidad(sumar, (parseInt(input?.value, 10) || 1) + 1);
      } else if (eliminar) {
        quitarDelCarrito(eliminar);
      }
    }
  });

  document.addEventListener("change", (e) => {
    const input = e.target.closest("input[data-cantidad-carrito]");
    if (!input) return;
    cambiarCantidad(input.dataset.cantidadCarrito, parseInt(input.value, 10) || 1);
  });

  document.getElementById("carrito-finalizar")?.addEventListener("click", async () => {
    const carrito = obtenerCarrito();
    if (!carrito.length) return alert("Tu carrito está vacío");
    try {
      const res = await fetch("/.netlify/functions/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: carrito.map((i) => ({ priceId: i.priceId, quantity: i.quantity })) })
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else alert("Error al crear la sesión de pago");
    } catch {
      alert("Error al procesar el pago");
    }
  });
}

function buscarProductoPorSlug(slugObjetivo) {
  for (const variedad of VARIEDADES) {
    for (const marca of variedad.marcas || []) {
      const grupos = marca.grupos || [{ titulo: "", productos: marca.productos || [] }];
      for (const grupo of grupos) {
        for (const nombre of grupo.productos || []) {
          if (slug(nombre) === slugObjetivo) {
            return { nombre, marca: marca.nombre || "", origen: marca.origen || "", variedad };
          }
        }
      }
    }
  }
  return null;
}

function pintar() {
  const T = TIENDA, V = VARIEDADES;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const h = decodeURIComponent(location.hash.slice(1));
  const rutas = { inicio: "inicio", "donde-estamos": "donde", "nuestros-productos": "productos", nosotros: "nosotros", ayuda: "ayuda", "aviso-legal": "legal", privacidad: "legal", cookies: "legal" };
  const pagina = h.startsWith("producto/") ? "producto" : (rutas[h] || (V.some((v) => v.id === h) ? "productos" : "inicio"));
  const logo = esc(T.logo || "logo.png");
  const nombreImg = T.logoNombre ? esc(T.logoNombre) : "";
  const nombreImgOscuro = T.logoNombreOscuro ? esc(T.logoNombreOscuro) : nombreImg;

  const menu = [["inicio", "#inicio", "Inicio"], ["donde", "#donde-estamos", "Dónde estamos"], ["productos", "#nuestros-productos", "Nuestros productos"], ["nosotros", "#nosotros", "Nosotros"], ["ayuda", "#ayuda", "Ayuda"]];
  const cant = obtenerCarrito().reduce((sum, item) => sum + (item.quantity || 0), 0);

  $("#cabecera").innerHTML = `<div class="wrap"><a class="logo-link" href="#inicio"><img class="logo-ico" src="${logo}" alt="">${nombreImg ? `<img class="nombre-img" src="${nombreImg}" width="358" height="55" alt="${esc(T.nombre)}">` : `<strong>${esc(T.nombre)}</strong>`}</a>`
    + `<nav aria-label="Principal">${menu.map((m) => `<a href="${m[1]}"${m[0] === pagina ? ' aria-current="page"' : ""}>${m[2]}</a>`).join("")}<button type="button" class="carrito-btn" id="carrito-toggle" aria-label="Carrito"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span class="carrito-contador" data-cantidad="${cant}">${cant}</span></button></nav></div>`;

  const ico = (a) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`;
  const SVGS = {
    instagram: ico('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>'),
    facebook: ico('<path d="M15 4h-2.5A3.5 3.5 0 0 0 9 7.5V10H6.5v3.5H9V20h3.5v-6.5h2.6l.6-3.5h-3.2V7.5c0-.6.4-1 1-1H15z"/>'),
    whatsapp: ico('<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z"/>'),
    tel: ico('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    mail: ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')
  };
  const redes = [["instagram", "Instagram", T.instagram], ["whatsapp", "WhatsApp", T.whatsapp ? "https://wa.me/" + T.whatsapp : ""], ["facebook", "Facebook", T.facebook], ["mail", "Correo electrónico", T.email ? "mailto:" + T.email : ""]].filter((r) => r[2]);
  $("#pie").innerHTML = `<div class="wrap pie"><span>© ${new Date().getFullYear()} ${esc(T.nombre)} · ${esc(T.direccion)}<span class="pie-legal"><a href="#aviso-legal">Aviso legal</a> · <a href="#privacidad">Privacidad</a> · <a href="#cookies">Cookies</a></span></span><div class="redes">`
    + redes.map((r) => r[2]
      ? `<a href="${esc(r[2])}" aria-label="${r[1]}" title="${r[1]}"${r[0] !== "mail" ? ' target="_blank" rel="noopener"' : ""}>${SVGS[r[0]]}</a>`
      : `<span role="img" aria-label="${r[1]} (próximamente)" title="Próximamente">${SVGS[r[0]]}</span>`).join("") + `</div></div>`;

  document.title = T.nombre + " · Productos de León en Fuenlabrada";
  const medirCab = () => document.documentElement.style.setProperty("--alto-cab", $("#cabecera").offsetHeight + "px");
  medirCab();
  if (window.ResizeObserver && !window.__roCab) { window.__roCab = new ResizeObserver(medirCab); window.__roCab.observe($("#cabecera")); }

  const horario = () => T.horario.map((x) => `<li class="horas"><span>${esc(x[0])}</span>${esc(x[1])}</li>`).join("");
  const contacto = () => [
    T.telefono ? `Teléfono: <a href="tel:${esc(T.telefono.replace(/\s/g, ""))}">${esc(T.telefono)}</a>` : "",
    T.whatsapp ? `WhatsApp: <a href="https://wa.me/${esc(T.whatsapp)}" target="_blank" rel="noopener">${esc(T.telefono)}</a>` : "",
    T.email ? `Email: <a href="mailto:${esc(T.email)}">${esc(T.email)}</a>` : "",
    T.instagram ? `Instagram: <a href="${esc(T.instagram)}">${esc("@" + T.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").split(/[/?#]/)[0])}</a>` : "",
    T.facebook ? `Facebook: <a href="${esc(T.facebook)}">${esc(T.facebook.replace(/^https?:\/\//, ""))}</a>` : ""
  ].filter(Boolean).map((f) => `<li>${f}</li>`).join("");
  const rutaUrl = "https://www.google.com/maps/dir/?api=1&destination=" + T.ubicacion.lat + "," + T.ubicacion.lng;

  const titulo = (clave, texto, etiqueta, clase) => {
    const t = (typeof TITULOS !== "undefined" && TITULOS[clave]) || {};
    if (!t.archivo) return `<${etiqueta}${etiqueta === "h1" ? ' class="titulo"' : ""}>${esc(texto)}</${etiqueta}>`;
    return `<${etiqueta} class="titulo-h${clase ? " " + clase : ""}"><img class="titulo-img" src="${esc(t.archivo)}" width="${t.ancho}" height="${t.alto}" alt="${esc(texto)}" style="--w:${t.ancho}"></${etiqueta}>`;
  };

  const C = "#680F0F", K = "#FEF5D1";
  const medallon = (dentro) => `<svg class="ilus" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="95" fill="${K}" stroke="${C}" stroke-width="5"/>${dentro}</svg>`;
  const ILUS = {
    cecinas: medallon(`<circle cx="100" cy="40" r="11" fill="none" stroke="${C}" stroke-width="4"/><path d="M92 49L82 60M108 49L118 60" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/><path d="M66 68C62 102 78 150 100 160 122 150 138 102 134 68 128 56 72 56 66 68Z" fill="${C}"/>`),
    embutidos: medallon(`<circle cx="100" cy="38" r="7" fill="none" stroke="${C}" stroke-width="4"/><path d="M64 66C58 112 70 152 100 152 130 152 142 112 136 66" fill="none" stroke="${C}" stroke-width="26" stroke-linecap="round"/>`),
    vinos: medallon(`<path d="M71 46L83 46 83 60C83 78 92 84 92 100L92 156Q92 162 86 162L68 162Q62 162 62 156L62 100C62 84 71 78 71 60Z" fill="${C}"/>`),
    mieles: medallon(`<rect x="62" y="64" width="76" height="16" rx="4" fill="${C}"/><rect x="66" y="80" width="68" height="76" rx="14" fill="${C}"/>`),
    quesos: medallon(`<path d="M50 100L156 92 120 118Z" fill="${K}" stroke="${C}" stroke-width="3" stroke-linejoin="round"/><path d="M50 100L120 118V154L50 136Z" fill="${C}"/>`),
    conservas: medallon(`<rect x="70" y="58" width="60" height="14" rx="3" fill="${C}"/><path d="M66 76h68v66q0 14-14 14H80q-14 0-14-14z" fill="${C}"/>`),
    dulces: medallon(`<rect x="58" y="60" width="84" height="84" rx="6" fill="${C}" transform="rotate(-12 100 102)"/>`),
    "la-chinata": `<img class="ilus" src="img/logo-chinata.png" alt="La Chinata">`
  };

  function inicio() {
    const [a, b] = [T.nombre.split(" ").slice(0, 2).join(" "), T.nombre.split(" ").slice(2).join(" ")];
    return `<div class="portada"><div class="wrap"><img class="logo" src="${logo}" alt="Logo de ${esc(T.nombre)}"><div><div class="cartel"><h1>${nombreImgOscuro ? `<img src="${nombreImgOscuro}" width="358" height="55" alt="${esc(T.nombre)}">` : esc(a) + (b ? "<br>" + esc(b) : "")}</h1><p>${esc(T.lema)}</p></div><div class="intro"><p>${esc(T.intro)}</p><div class="botones"><a class="btn" href="#nuestros-productos">Nuestros productos</a><a class="btn btn-sec" href="#donde-estamos">Dónde estamos</a></div></div></div></div></div>
    <section><div class="wrap">${titulo("variedades", "Nuestras variedades", "h2")}<p class="sub">${esc(T.subProductos)}</p><ul class="tiles" id="tilesInicio">${V.map((v) => `<li class="tile"><button type="button" data-id="${esc(v.id)}" aria-expanded="false" aria-controls="panelVariedad"><h3>${esc(v.nombre)}</h3><p>${esc(v.resumen)}</p><span>Saber más</span></button></li>`).join("")}</ul></div></section>
    <section class="nosotros nosotros-home"><div class="wrap"><div>${titulo("nosotros", "Nosotros", "h2")}<p>${esc(T.sobre)}</p><a class="btn" href="#nosotros">Saber más</a></div>${T.fotoTienda ? `<img class="foto" src="${esc(T.fotoTienda)}" alt="Fachada de ${esc(T.nombre)}">` : ""}</div></section>
    <section><div class="wrap">${titulo("cazurros", "Nuestros cazurros de confianza", "h2")}<p class="sub">${esc(T.subCazurros)}</p><ul class="cazurros">${CAZURROS.map((c) => `<li>${c.foto ? `<img class="cz-foto" src="${esc(c.foto)}" alt="${esc(c.nombre)}" loading="lazy">` : (ILUS[c.categoria] || "")}<h3>${esc(c.nombre)}</h3><p class="marca">${esc(c.marca)}</p><p>${esc(c.detalle)}</p></li>`).join("")}</ul></div></section>
    <section class="nosotros"><div class="wrap">${titulo("visitanos", "Visítanos", "h2")}<div class="info"><div><h3>${esc(T.direccion)}</h3><ul>${horario()}</ul><a class="btn" href="#donde-estamos">Cómo llegar</a></div><div><h3>Contacto</h3><ul>${contacto()}</ul><a class="btn" href="#ayuda">Ayuda y contacto</a></div></div></div></section>`;
  }

  function donde() {
    const u = T.ubicacion, d = 0.006, e = 0.004;
    const osm = `https://www.openstreetmap.org/export/embed.html?bbox=${u.lng - d},${u.lat - e},${u.lng + d},${u.lat + e}&layer=mapnik&marker=${u.lat},${u.lng}`;
    const mapa = T.mapaImagen ? `<a href="${rutaUrl}"><img src="${esc(T.mapaImagen)}" alt="Mapa con la ubicación de ${esc(T.nombre)}"></a>` : `<iframe src="${osm}" title="Mapa con la ubicación de ${esc(T.nombre)}" loading="lazy"></iframe>`;
    const tr = T.transporte, lista = (a) => a.map((x) => `<li>${esc(x.nombre)}<small>${esc(x.detalle)}</small></li>`).join("");
    return `<section><div class="wrap">${titulo("donde", "Dónde estamos", "h1", "grande")}<p class="sub">${esc(T.direccion)}</p><div class="mapa">${mapa}</div><a class="btn" href="${rutaUrl}">Cómo llegar con Google Maps</a></div></section>
    <section class="nosotros"><div class="wrap"><div class="info"><div><h3>Horario</h3><ul>${horario()}</ul></div><div><h3>Contacto</h3><ul>${contacto()}</ul></div></div></div></section>
    <section><div class="wrap"><h2>Cómo llegar</h2><p class="sub">Transporte público cercano.</p><div class="tarjetas"><div><h3>En tren</h3><ul>${lista(tr.tren)}</ul></div><div><h3>En metro</h3><ul>${lista(tr.metro)}</ul></div><div><h3>En autobús</h3><ul class="paradas">${tr.autobus.map((p) => `<li><strong>${esc(p.nombre)}</strong>${p.distancia ? `<small>${esc(p.distancia)}</small>` : ""}<span class="num">Parada ${esc(p.numero)}</span><span class="lin">Líneas: ${esc(p.lineas)}</span></li>`).join("")}</ul></div></div>${tr.nota ? `<p class="nota">${esc(tr.nota)}</p>` : ""}</div></section>`;
  }

  function productos() {
    const activa = V.some((v) => v.id === h) ? h : V[0].id;
    return `<section style="padding-bottom:28px"><div class="wrap" style="display:block">${titulo("productos", "Nuestros productos", "h1", "grande")}<p class="sub">${esc(T.subProductos)}</p></div></section>
      <nav class="barra-fija" id="barraFija" aria-label="Familias de productos"><div class="wrap">${V.map((v) => `<a href="#${esc(v.id)}" data-fam="${esc(v.id)}"${v.id === activa ? ' aria-current="true"' : ""}>${esc(v.nombre)}</a>`).join("")}</div></nav>
      <section class="pm-zona" id="zonaProd"><div class="wrap">${zonaFamilia(activa)}</div></section>`;
  }

  function zonaFamilia(id) {
    const v = V.find((x) => x.id === id) || V[0];
    const grupos = (m) => m.grupos || [{ titulo: "", productos: m.productos || [] }];
    const cuenta = (m) => grupos(m).reduce((n, g) => n + g.productos.length, 0);
    const lista = (m) => grupos(m).map((g) => `${g.titulo ? `<h4>${esc(g.titulo)}</h4>` : ""}<ul class="pm-chips">${g.productos.map((x) => `<li><a href="#producto/${slug(x)}" class="pm-chip-link">${esc(x)}</a></li>`).join("")}</ul>`).join("");
    const ms = v.marcas || [];
    const total = ms.reduce((n, m) => n + cuenta(m), 0), conNombre = ms.filter((m) => m.nombre).length;
    const filas = ms.map((m, i) => {
      if (!m.nombre) return `<div class="pm-fila pm-suelta"><div class="pm-cuerpo"><h4>En la despensa</h4>${m.texto ? `<p>${esc(m.texto)}</p>` : ""}${lista(m)}</div></div>`;
      const abierta = i === ms.findIndex((x) => x.nombre), cid = `pm-${esc(v.id)}-${i}`;
      return `<div class="pm-fila${abierta ? " abierta" : ""}"><button type="button" class="pm-cab" aria-expanded="${abierta}" aria-controls="${cid}"><span class="pm-nombre"><span class="pm-marca">${esc(m.nombre)}</span>${m.origen ? `<span class="pm-origen">${esc(m.origen)}</span>` : ""}</span><span class="pm-num">${cuenta(m)} ${cuenta(m) === 1 ? "producto" : "productos"}</span><span class="pm-flecha" aria-hidden="true"></span></button><div class="pm-cuerpo" id="${cid}"${abierta ? "" : " hidden"}>${m.texto ? `<p>${esc(m.texto)}</p>` : ""}${lista(m)}</div></div>`;
    }).join("");
    const etiqueta = (conNombre ? `${conNombre} ${conNombre === 1 ? "marca" : "marcas"} · ` : "") + `${total} ${total === 1 ? "producto" : "productos"}`;
    return `<aside class="pm-intro"><div class="pm-intro-cab">${v.imagen ? `<img class="ilus" src="${esc(v.imagen)}" alt="">` : (ILUS[v.id] || "")}<div><h2>${esc(v.nombre)}</h2><span class="pm-cuenta">${etiqueta}</span></div></div><div class="pm-intro-txt">${v.texto.map((t) => `<p>${esc(t)}</p>`).join("")}${v.texto.length > 1 ? `<button type="button" class="pm-mas" aria-expanded="false">Leer más</button>` : ""}</div></aside><div class="pm-acordeon">${filas}</div>`;
  }

  function nosotros() {
    const N = NOSOTROS, ps = (a) => a.map((t) => `<p>${esc(t)}</p>`).join("");
    return `<section><div class="wrap">${titulo("nosotros", "Nosotros", "h1", "grande")}<p class="sub">${esc(T.sobre)}</p>${T.fotoTienda ? `<img class="foto" src="${esc(T.fotoTienda)}" alt="Fachada de ${esc(T.nombre)}">` : ""}</div></section>
    <section class="nosotros"><div class="wrap historia"><div class="hist-logo"><img src="${logo}" alt="Logo de ${esc(T.nombre)}"></div><div><h2>${esc(N.logo.titulo)}</h2>${ps(N.logo.parrafos)}</div></div></section>
    <section><div class="wrap"><h2>${esc(N.nombre.titulo)}</h2><div class="texto-ancho">${ps(N.nombre.parrafos)}</div><blockquote class="cita">${esc(N.nombre.cita)}</blockquote><div class="botones" style="margin-top:32px"><a class="btn" href="#nuestros-productos">Nuestros productos</a><a class="btn" href="#donde-estamos">Dónde estamos</a></div></div></section>`;
  }

  function legal() {
    const L = LEGAL, tel = esc(T.telefono), mail = esc(T.email), mailA = `<a href="mailto:${mail}">${mail}</a>`;
    const titular = `${esc(L.titular)}, con NIF ${esc(L.nif)} y domicilio en ${esc(L.domicilio)}`;
    const bloque = (id, t, html) => `<article class="legal" id="${id}"><h2>${t}</h2>${html}<p class="legal-fecha">Última actualización: ${esc(L.actualizado)}.</p></article>`;
    return `<section><div class="wrap legal-wrap">${titulo("legal", "Información legal", "h1", "grande")}<p class="sub"><a href="#aviso-legal">Aviso legal</a> · <a href="#privacidad">Política de privacidad</a> · <a href="#cookies">Cookies</a></p>`
      + bloque("aviso-legal", "Aviso legal", `<p>Titularidad de ${titular} (${esc(T.nombre)}). Teléfono: ${tel} · ${mailA}.</p>`)
      + bloque("privacidad", "Política de privacidad", `<p>Solo tratamos los datos que nos envíes para responder a tu consulta.</p>`)
      + bloque("cookies", "Política de cookies", `<p>Esta web no utiliza cookies propias de análisis ni publicidad.</p>`)
      + `</div></section>`;
  }

  function ayuda() {
    const wa = T.whatsapp ? "https://wa.me/" + T.whatsapp + "?text=" + encodeURIComponent("¡Hola! Os escribo desde la web de " + T.nombre + ". ") : "";
    const usuarioIg = T.instagram ? "@" + T.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").split(/[/?#]/)[0] : "";
    const canales = [
      wa && ["whatsapp", "WhatsApp", "Escríbenos y te contestamos en cuanto podamos.", wa, "Escribir", true],
      T.instagram && ["instagram", "Instagram", "Mensaje directo a " + usuarioIg + ".", T.instagram, "Ir a Instagram", true],
      T.email && ["mail", "Correo electrónico", T.email, "mailto:" + T.email, "Enviar un correo", false],
      T.telefono && ["tel", "Teléfono", T.telefono + " · en horario de tienda", "tel:" + T.telefono.replace(/\s/g, ""), "Llamar", false]
    ].filter(Boolean);
    return `<section><div class="wrap">${titulo("ayuda", "Ayuda", "h1", "grande")}<p class="sub">¿Quieres más información, hacer un encargo o preguntarnos por algún producto?</p><div class="canales">${canales.map((c) => `<a class="canal" href="${esc(c[3])}"${c[5] ? ' target="_blank" rel="noopener"' : ""}><span class="canal-ico">${SVGS[c[0]]}</span><strong>${esc(c[1])}</strong><span class="canal-txt">${esc(c[2])}</span><span class="btn">${esc(c[4])}</span></a>`).join("")}</div><div class="canal-horario"><h3>Horario de la tienda</h3><ul>${horario()}</ul></div></div></section>`;
  }

  function fichaProducto() {
    const slugUrl = h.replace(/^producto\//, "");
    const k = slug(slugUrl);
    const info = buscarProductoPorSlug(k);
    const nombre = info ? info.nombre : slugUrl.replace(/-/g, " ");
    const subtitulo = info ? [info.marca, info.origen].filter(Boolean).join(" · ") : "";
    const detalleCatalogo = CATALOGO[k] || {};
    const descripcion = detalleCatalogo.info || (info && info.variedad && info.variedad.resumen) || "Producto seleccionado de nuestra despensa.";

    const waMsg = encodeURIComponent(`Hola, me gustaría consultar disponibilidad o pedir: ${nombre}`);
    const waHref = T.whatsapp ? "https://wa.me/" + T.whatsapp + "?text=" + waMsg : ""; 