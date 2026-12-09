// Servidor de Mercado Pago para Electrum CDMX (Checkout Pro).
// Crea la preferencia con el total exacto del carrito y devuelve el link
// de pago (init_point). El sitio lo llama desde el botón de Mercado Pago.
//
// El Access Token va en la variable de entorno MP_ACCESS_TOKEN, nunca en
// este código ni en el sitio. Es el token de producción de la cuenta de
// Mercado Pago de Electrum (developers.mercadopago.com).
//
// Arranque:  npm install && MP_ACCESS_TOKEN=... npm start
// El sitio usa la URL de este servidor en MP_SERVER_URL (js/script.js).

const express = require("express");
const cors = require("cors");
const { MercadoPagoConfig, Preference } = require("mercadopago");

const app = express();
app.use(cors());
app.use(express.json());

const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN || "" });
const preference = new Preference(client);

app.get("/", (req, res) => res.json({ ok: true, service: "electrum-mp" }));

app.post("/create_preference", async (req, res) => {
  try {
    const items = (req.body.items || []).map((it) => ({
      title: String(it.title).slice(0, 256),
      quantity: Number(it.quantity),
      unit_price: Number(it.unit_price),
      currency_id: "MXN",
    }));
    if (!items.length) return res.status(400).json({ error: "Sin productos" });
    const payer = req.body.payer || {};
    const result = await preference.create({
      body: {
        items,
        payer: { name: payer.name || undefined, email: payer.email || undefined },
        back_urls: {
          success: "https://codetrax-web.github.io/electrum/#/pago-exito",
          failure: "https://codetrax-web.github.io/electrum/#/pago-fallo",
          pending: "https://codetrax-web.github.io/electrum/#/pago-pendiente",
        },
        auto_return: "approved",
      },
    });
    res.json({ init_point: result.init_point });
  } catch (e) {
    console.error(e);
    res.status(400).json({ error: "No se pudo crear el pago" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("MP server en puerto " + port));
