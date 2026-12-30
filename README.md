# Web de La Despensa Cazurra: guía para seguir trabajando

Web publicada en **https://ladespensacazurra.com**. Está alojada en **Netlify**, en el proyecto `ladespensacazurra`. El dominio está en **Squarespace**, que es donde Google Workspace dejó los dominios en 2024.

## Qué hay en la carpeta `web/`

Esta carpeta es justo lo que se sube a Netlify:

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Toda la web: HTML, CSS y JavaScript sin librerías, en un solo archivo. Las fotos van metidas dentro como base64. |
| `favicon.png`, `apple-touch-icon.png` | Icono de la pestaña y del acceso directo en el móvil (el logo de Genarín). |
| `og.jpg` | Imagen de la tarjeta que sale al compartir el enlace por WhatsApp o redes (1200×630). |

No hay paso de compilación, ni `npm`, ni dependencias. Se abre `index.html` en el navegador y funciona. Lo único externo son las tipografías de Google Fonts.

## Cómo está organizado `index.html`

Los números de línea son aproximados.

- **`<head>`**: título, descripción para Google, icono y etiquetas `og:` para la tarjeta de WhatsApp.
- **`<style>`** (desde la línea ~23): todos los estilos. Los colores de la marca están en variables CSS (`--burdeos`, `--crema`…).
- **`<script>`** (desde la línea ~333). Primero van los **datos**, que es casi todo lo que se suele tocar:
  - `TIENDA` (~341): nombre, dirección, teléfono, WhatsApp, correo, Instagram, horario, cómo llegar (bus, metro, coche), textos de portada y fotos (`logo`, `fotoTienda`…).
  - `LEGAL` (~401): titular del aviso legal (sociedad, NIF, domicilio y, cuando se tengan, los datos del Registro Mercantil).
  - `VARIEDADES` (~416): las familias de "Nuestros productos" (cecinas, embutidos, vinos, mieles, quesos, conservas, dulces, La Chinata). Cada una tiene un `resumen`, un `texto` y `marcas: [{ nombre, origen, texto, productos | grupos: [{ titulo, productos }] }]`.
  - `CAZURROS` (~648): los 5 productos destacados de la portada. Cada uno puede llevar una `foto` circular.
  - `TITULOS` (~659): los títulos dibujados en SVG.
- Después de los datos va el **código** (`function pintar()`, ~672). Funciona como una web de una sola página con rutas por `#hash`: `#inicio`, `#donde-estamos`, `#nuestros-productos`, `#cecinas`, `#nosotros`, `#ayuda`, `#aviso-legal`, `#privacidad`, `#cookies`.

## Decisiones ya tomadas (para no deshacerlas sin querer)

- **Precios:** la web **no muestra precios**. Los precios solo van en el catálogo en PDF.
- **Costco:** no se pone nada de Costco.
- **Contacto:** no hay formulario. El contacto es por WhatsApp, Instagram, correo y teléfono (página Ayuda).
- **Cookies:** la web **no usa cookies** ni analítica. Si se añade alguna (Google Analytics, un mapa incrustado…), hay que pedir consentimiento y actualizar la política de cookies.
- **Fotos:** con fondo blanco y solo el producto.
- **La tienda online:** está en una copia de pruebas aparte y **no** está publicada.

## Cómo publicar un cambio

El repositorio está conectado a Netlify y `netlify.toml` le indica que publique la carpeta `web/`, sin paso de compilación.

1. Edita los archivos de `web/`.
2. Pruébalo abriendo `web/index.html` en el navegador (escritorio y móvil).
3. Haz commit y push a `main`. Netlify publica solo en unos segundos.
4. Si algo sale mal: en Netlify → Deploys, elige un despliegue anterior y pulsa "Publish deploy", o revierte el commit.

El repositorio es **público** a propósito. En el plan gratuito de Netlify, los Git Contributors son gratis solo en repos públicos; con un repo privado se bloquearían los despliegues de colaboradores. No subas nunca contraseñas ni claves.

**Importante:**
- **Visibilidad:** el proyecto tiene que seguir en **Public** (Project configuration → Visitor access). Si se pone en "Private", la web pide iniciar sesión en Netlify.
- **DNS en Squarespace:** solo se usan `A @ → 75.2.60.5` y `CNAME www → ladespensacazurra.netlify.app`. **No tocar los registros MX y TXT de Google**, que son los del correo de info@.
- **HTTPS:** el certificado de Let's Encrypt se renueva solo.

## Pendiente

- Añadir los datos del Registro Mercantil en `LEGAL.registro`.
- Dar de alta la web en Google Search Console y ponerla en Google Business Profile.
