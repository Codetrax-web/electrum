# Servidor de Mercado Pago — Electrum CDMX

Servidor Node/Express que crea la preferencia de Checkout Pro con el total
exacto del carrito y devuelve el link de pago. Es el método del video
"Guía Completa: Cómo Integrar Mercado Pago con HTML y JavaScript"
(Cristian Cabrera): el sitio le manda el carrito y el servidor crea la
preferencia. Sin Supabase.

## Qué necesita

- Node 18 o más.
- La variable de entorno `MP_ACCESS_TOKEN` con el Access Token de
  producción de la cuenta de Mercado Pago de Electrum
  (developers.mercadopago.com, aplicación de Checkout Pro). Nunca va en el
  código ni en el sitio.

## Correrlo en local

```bash
npm install
MP_ACCESS_TOKEN=APP_USR-... npm start
```

El servidor queda en `http://localhost:3000`. Prueba con:

```bash
curl -X POST http://localhost:3000/create_preference \
  -H "Content-Type: application/json" \
  -d '{"items":[{"title":"Prueba","quantity":1,"unit_price":100}]}'
```

Debe devolver un `init_point`.

## Subirlo (ejemplo con Render, gratis)

1. Crea un Web Service en render.com conectado a este repo.
2. Build Command: `npm install` (Root Directory: `server`).
3. Start Command: `npm start`.
4. En Environment, agrega `MP_ACCESS_TOKEN` con el token de producción.
5. Render te da una URL como `https://electrum-mp.onrender.com`.

## Conectar el sitio

Pon esa URL en `MP_SERVER_URL` en `js/script.js` (hoy está vacía). Sin esa
URL, el botón de Mercado Pago abre el link de monto abierto
(link.mercadopago.com.mx/electrumcdmx), donde el cliente escribe el monto.

## Rutas

- `GET /` — salud del servidor.
- `POST /create_preference` — recibe `{ items: [{title, quantity, unit_price}], payer: {name, email} }` y devuelve `{ init_point }`.
