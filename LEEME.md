# Guía sencilla de la web de La Despensa Cazurra

La web pública es **https://ladespensacazurra.com**. Está alojada en Netlify y el dominio se gestiona desde Squarespace. Esta guía explica dónde hacer los cambios habituales y cómo publicarlos, sin dar por hecho que sabes programar.

## Qué hay en este repositorio

- **`web/`**: contiene la web que ven los clientes.
- **`web/index.html`**: página principal. Aquí están la mayoría de los textos, los datos de contacto y el diseño.
- **`web/catalogo.js`**: información de los productos del catálogo y de las páginas de producto.
- **`web/img/`**: fotografías, logos e iconos usados en la web. Si cambias una imagen, conserva su nombre y su ubicación para que la página pueda encontrarla.
- **`web/carrusel.js` y `web/img/carrusel/`**: fotos y funcionamiento del carrusel automático bajo la presentación de Inicio. Cada foto tiene una versión WebP de escritorio y otra terminada en `-movil.webp`.
- **`netlify/functions/crear-checkout.js`**: crea el pago de Stripe con los precios y la disponibilidad de `web/catalogo.js`.
- **`optimizar_imagenes.py`**: guarda los originales en `backup_imagenes/` y genera WebP de ancho máximo 800 px (1400 px para carruseles y banners), calidad 80. Requiere Python y Pillow: `python -m pip install pillow`. Ejecútalo desde la raíz con `python optimizar_imagenes.py` y actualiza las rutas de las imágenes nuevas en la web. Los iconos y la imagen para redes conservan sus originales por compatibilidad.
- **`qr/`**: imágenes de los códigos QR de la web.
- **`netlify.toml`**: ajustes técnicos de publicación. No hace falta tocarlo para cambiar textos o fotos.

La página principal carga `catalogo.js`, pero no carga `app.js`. Para cambiar algo que se vea en la web, no edites `app.js` salvo que alguien que mantenga el sitio te indique que debes hacerlo.

## Configurar pagos con Stripe

En Netlify, añade la variable de entorno `STRIPE_SECRET_KEY` con la clave secreta de Stripe, sin guardarla en el repositorio. Usa primero una clave de prueba y prueba el pago en un despliegue de Netlify; abrir los archivos locales no ejecuta la función. Para instalar las dependencias y ejecutar las pruebas: `npm install` y `npm test`.

El pago cobra los productos disponibles al precio del catálogo, pero no calcula gastos de envío ni solicita una dirección de entrega. El carrito no se vacía automáticamente y la vuelta a la web no confirma por sí sola el pago: comprueba los pedidos en Stripe antes de prepararlos.

## Cambiar un texto, un horario o un dato de contacto

1. Abre `web/index.html` con un editor de texto o de código.
2. Busca el texto que quieres cambiar. Los datos principales están agrupados bajo nombres como `TIENDA` (contacto, horario y textos), `LEGAL` (datos legales) y `VARIEDADES` (familias de productos).
3. Cambia solo el texto que va entre comillas. Conserva las comillas, las comas y las llaves que lo rodean; son parte de la estructura del archivo.
4. Guarda el archivo y comprueba la página antes de publicarla.

Para cambiar nombres, descripciones o información de productos del catálogo, revisa `web/catalogo.js`. Si no encuentras el dato o no estás segura de qué parte cambiar, pide ayuda antes de editar el código.

## Ver el cambio antes de publicarlo

Puedes abrir `web/index.html` en un navegador para revisar la página principal en tu ordenador. Comprueba también que se vea bien en una pantalla estrecha, como la de un móvil. Si alguna función del catálogo no funciona al abrir el archivo directamente, no significa necesariamente que esté rota: algunas funciones solo trabajan cuando la web está publicada.

## Publicar los cambios

Netlify publica la web cuando se envían los cambios del repositorio a la rama `main`. Si usas **GitHub Desktop**:

1. Abre en GitHub Desktop este repositorio y revisa la lista de cambios.
2. Escribe una breve descripción de lo que has cambiado y pulsa **Commit to main**.
3. Pulsa **Push origin** para enviar los cambios.
4. Netlify publicará la nueva versión automáticamente en unos segundos o minutos.

Si no utilizas GitHub Desktop, pide a quien gestione el repositorio que publique los cambios. No arrastres archivos a Netlify ni cambies sus ajustes de publicación sin confirmarlo: el proyecto está conectado al repositorio.

Si algo sale mal, en Netlify → **Deploys** se puede volver a publicar una versión anterior. El repositorio debe seguir siendo **público**; cambiarlo a privado puede impedir las publicaciones de colaboradores en el plan actual. No guardes contraseñas ni claves en este repositorio.

## Cosas importantes que no hay que cambiar por accidente

- **Dominio y correo:** el dominio se gestiona en Squarespace. Los registros `A @ → 75.2.60.5` y `CNAME www → ladespensacazurra.netlify.app` se usan para la web. No cambies los registros `MX` ni `TXT`: son necesarios para el correo de Google.
- **HTTPS:** el certificado de seguridad se renueva automáticamente.
- **Cookies y analítica:** la web indica que no usa cookies propias de análisis ni publicidad. Si se añade una herramienta de análisis o un servicio externo, hay que revisar el consentimiento y la política de cookies.

## Pendientes conocidos

- Completar los datos del Registro Mercantil en la información legal.
- Dar de alta la web en Google Search Console y añadirla a Google Business Profile.
