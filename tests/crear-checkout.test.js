const test = require("node:test");
const assert = require("node:assert/strict");
const { crearHandler } = require("../netlify/functions/crear-checkout.js");
const { CATALOGO } = require("../web/catalogo.js");

const anterior = process.env.STRIPE_SECRET_KEY;
test.after(() => {
  if (anterior === undefined) delete process.env.STRIPE_SECRET_KEY;
  else process.env.STRIPE_SECRET_KEY = anterior;
});

const producto = CATALOGO["cecina-de-wagyu-loncheada"];
const entrada = (p, cantidad = 1) => ({ nombre: p.nombre, precio: p.precio, cantidad });
const peticion = carrito => ({ httpMethod: "POST", body: JSON.stringify({ carrito }) });

test("crea una sesión EUR con el precio del catálogo", async () => {
  process.env.STRIPE_SECRET_KEY = "clave-de-prueba";
  let opciones;
  const handler = crearHandler(clave => {
    assert.equal(clave, "clave-de-prueba");
    return { checkout: { sessions: { create: async datos => {
      opciones = datos;
      return { url: "https://checkout.stripe.com/test" };
    } } } };
  });
  const result = await handler(peticion([entrada(producto, 2)]));
  assert.equal(result.statusCode, 200);
  assert.equal(JSON.parse(result.body).url, "https://checkout.stripe.com/test");
  assert.equal(opciones.mode, "payment");
  assert.deepEqual(opciones.line_items, [{
    price_data: { currency: "eur", product_data: { name: producto.nombre }, unit_amount: 899 },
    quantity: 2
  }]);
  assert.equal(opciones.success_url, "https://ladespensacazurra.com/?checkout=exito");
  assert.equal(opciones.cancel_url, "https://ladespensacazurra.com/?checkout=cancelado#inicio");
});

test("rechaza datos manipulados, cantidades inválidas y productos no disponibles", async () => {
  const handler = crearHandler(() => { throw new Error("No debe llamar a Stripe"); });
  const agotado = CATALOGO["costilla-adobada"];
  const pendiente = CATALOGO["impresiones-blanco"];
  for (const carrito of [
    [],
    [{ ...entrada(producto), precio: 0.01 }],
    [{ ...entrada(producto), nombre: "Producto inexistente" }],
    [entrada(producto, 0)],
    [entrada(producto, 1.5)],
    [entrada(producto), entrada(producto)],
    [entrada(agotado)],
    [entrada(pendiente)]
  ]) {
    assert.equal((await handler(peticion(carrito))).statusCode, 400);
  }
  assert.equal((await handler({ httpMethod: "GET" })).statusCode, 405);
  assert.equal((await handler({ httpMethod: "POST", body: "{" })).statusCode, 400);
});

test("informa de errores de configuración y de Stripe", async () => {
  delete process.env.STRIPE_SECRET_KEY;
  const handler = crearHandler(() => ({ checkout: { sessions: { create: async () => {
    throw new Error("Stripe no disponible");
  } } } }));
  assert.equal((await handler(peticion([entrada(producto)]))).statusCode, 503);
  process.env.STRIPE_SECRET_KEY = "clave-de-prueba";
  assert.equal((await handler(peticion([entrada(producto)]))).statusCode, 502);
});
