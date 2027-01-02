const Stripe = require("stripe");
const { CATALOGO } = require("../../web/catalogo.js");

const PRODUCTOS = new Map(Object.values(CATALOGO).map(producto => [producto.nombre, producto]));
const WEB = "https://ladespensacazurra.com";
const respuesta = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  body: JSON.stringify(body)
});

function crearHandler(crearStripe = clave => new Stripe(clave)) {
  return async event => {
    if (event.httpMethod !== "POST") {
      return respuesta(405, { error: "Método no permitido." });
    }

    let carrito;
    try {
      ({ carrito } = JSON.parse(event.body));
    } catch (error) {
      return respuesta(400, { error: "La petición no contiene JSON válido." });
    }
    if (!Array.isArray(carrito) || carrito.length === 0 || carrito.length > 100) {
      return respuesta(400, { error: "El carrito debe contener entre 1 y 100 productos." });
    }

    const nombres = new Set();
    const line_items = [];
    for (const item of carrito) {
      if (!item || typeof item.nombre !== "string" || typeof item.precio !== "number" ||
          !Number.isSafeInteger(item.cantidad) || item.cantidad < 1 || item.cantidad > 999999 ||
          nombres.has(item.nombre)) {
        return respuesta(400, { error: "El carrito contiene productos o cantidades no válidos." });
      }
      nombres.add(item.nombre);
      const producto = PRODUCTOS.get(item.nombre);
      if (!producto || producto.agotado || producto.precio == null ||
          !Number.isFinite(producto.precio) || producto.precio <= 0 ||
          item.precio !== producto.precio) {
        return respuesta(400, { error: "Un producto no está disponible o su precio ha cambiado. Revisa el carrito." });
      }
      line_items.push({
        price_data: {
          currency: "eur",
          product_data: { name: producto.nombre },
          unit_amount: Math.round(producto.precio * 100)
        },
        quantity: item.cantidad
      });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      console.error("STRIPE_SECRET_KEY no está configurada.");
      return respuesta(503, { error: "El pago no está configurado. Inténtalo más tarde." });
    }
    try {
      const stripe = crearStripe(process.env.STRIPE_SECRET_KEY);
      const sesion = await stripe.checkout.sessions.create({
        mode: "payment",
        line_items,
        success_url: `${WEB}/?checkout=exito`,
        cancel_url: `${WEB}/?checkout=cancelado#inicio`
      });
      if (!sesion.url) throw new Error("Stripe no devolvió una URL de pago.");
      return respuesta(200, { url: sesion.url });
    } catch (error) {
      console.error("No se pudo crear la sesión de Stripe:", error);
      return respuesta(502, { error: "No se pudo iniciar el pago. Inténtalo de nuevo." });
    }
  };
}

exports.handler = crearHandler();
exports.crearHandler = crearHandler;
