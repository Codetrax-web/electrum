# Electrum CDMX — Tienda en línea (sitio estático)

Sitio estático de la tienda en línea de **Electrum CDMX**, material eléctrico de
baja y media tensión. Réplica del escaparate de
[Tiendanube](https://electrumcdmx.mitiendanube.com/), reconstruida con HTML, CSS
y JavaScript sin dependencias y sin paso de compilación, lista para publicarse
en GitHub Pages.

## Estructura

```
/
├── index.html          # Estructura de la tienda (una sola página, secciones por JS)
├── css/
│   └── styles.css      # Todos los estilos
├── js/
│   ├── catalog-data.js # Catálogo completo incluido en la página (generado, ver abajo)
│   └── script.js       # Lógica: catálogo, búsqueda, carrito, navegación
├── tools/
│   └── build-catalog-data.py  # Regenera js/catalog-data.js desde data/
├── data/               # Contenido de productos, un archivo JSON por categoría (10)
│   ├── tuberia.json
│   ├── cables.json
│   ├── gabinetes-cajas.json
│   ├── accesorios.json
│   ├── tableros.json
│   ├── centros-carga.json
│   ├── tierras.json
│   ├── transformadores.json
│   ├── luminaria.json
│   └── placas.json
├── assets/
│   └── img/            # Imágenes propias (ver "Imágenes")
└── README.md
```

## Contenido y productos

El contenido de los productos **no está en el HTML**: vive en `data/*.json`,
un archivo por categoría (10 categorías, 122 productos). Para que la tienda
no dependa de cargar esos archivos en el navegador, el catálogo va incluido
en la página en `js/catalog-data.js` (generado desde los JSON), y
`js/script.js` lo lee directamente al cargar. Las secciones *Novedades*,
*Lo más buscado*, las páginas de categoría y los resultados de búsqueda se
dibujan desde ahí.

Cada categoría tiene además su propia dirección, por ejemplo
`#/categoria/cables`, así que se puede compartir el enlace directo a una
categoría y abrirla sin pasar por el menú.

### Detalle de producto

Cada tarjeta lleva arriba una etiqueta con su categoría. Al presionarla (o la
foto o el nombre) se abre el detalle completo del producto: foto grande,
marca, SKU, precio (y unidad cuando aplica, como *por metro*), subcategorías
y los botones de agregar al carrito y cotizar por WhatsApp. Se cierra con la
✕, con Escape o tocando fuera.

### Formato de un producto

```json
{
  "id": "cables-01",
  "nombre": "CABLE THW-LS/THHW-LS RoHS 12 AWG ROJO IUSA",
  "precio": 1893.90,
  "moneda": "MXN",
  "marca": "IUSA",
  "unidad": "por metro",
  "imagen": "https://dcdn-us.mitiendanube.com/stores/004/458/742/products/cable-thw-ls_thhw-ls-12-caja-100-m-d6cf78683356e549fa17126256446481-480-0.webp",
  "novedad": false,
  "destacado": true
}
```

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `id` | Sí | Único en todo el catálogo, con el prefijo de su categoría (`cables-01`). |
| `nombre` | Sí | Nombre exacto como aparece en la tienda. |
| `precio` | Sí | Número en pesos mexicanos, sin símbolo ni comas. |
| `moneda` | Sí | `MXN`. |
| `marca` | Sí | Marca del producto. |
| `unidad` | No | Ej. `"por metro"`: se muestra como *Precio por metro*. |
| `imagen` | Sí | URL de la foto del producto (ver *Imágenes*). |
| `novedad` | No | `true` lo muestra en la sección *Novedades*. |
| `destacado` | No | `true` lo muestra en la sección *Lo más buscado*. |

### Cómo agregar o editar productos

1. Abre el JSON de su categoría en `data/`.
2. Agrega un objeto con el formato de arriba (o edita precio, nombre o imagen).
3. Regenera el catálogo incluido (obligatorio, o el cambio no se verá en el sitio):

```bash
python3 tools/build-catalog-data.py
```

4. Sube los cambios. No hay que tocar el HTML ni el JS.
5. Para una categoría nueva: crea `data/nueva-categoria.json` con la misma
   estructura, agrégala a la lista `ORDER` de `tools/build-catalog-data.py`
   y añade su familia en `families` y su descripción en `catInfo` de
   `js/script.js`.

### Imágenes

Hoy las fotos apuntan al CDN de la tienda (`dcdn-us.mitiendanube.com`), que es
donde viven las imágenes originales. Para autoalojarlas:

1. Descarga la imagen a `assets/img/` (por ejemplo `assets/img/cable-thw-12-rojo.webp`).
2. Cambia el campo `imagen` del producto a la ruta relativa
   (`"assets/img/cable-thw-12-rojo.webp"`).
3. Si una imagen no carga, la tarjeta muestra una ilustración de respaldo en
   lugar de romperse.

### Fichas técnicas (PDF)

Cada tarjeta de producto y su detalle tienen un botón "Ficha técnica" que
descarga el PDF del producto. Para que funcione, sube el PDF a la carpeta
`Catalogos/` con el nombre del id del producto:

```
Catalogos/iluminacion-01.pdf
Catalogos/cables-03.pdf
```

El id es el mismo que aparece en `data/*.json` y en la ficha del producto
(SKU). El botón revisa si el archivo existe: si está, lo descarga; si todavía
no se ha subido, avisa que aún no está disponible y sugiere pedirlo por
WhatsApp. No hay que tocar el código cuando se suba un PDF nuevo: en cuanto
el archivo esté en `Catalogos/` con el nombre correcto, el botón ya funciona.

## Diseño

El sitio usa el sistema de diseño de Electrum: fondo oscuro `#111111`,
naranja primario `#FF6A00`, fondo claro `#F2F2F2`, texto secundario
`#6B6B6B` y azul de acento `#1E5BFF`. Tipografías: Space Grotesk
(títulos) y Plus Jakarta Sans (texto), cargadas desde Google Fonts.

- Botón primario: naranja con texto oscuro ("Solicitar Cotización",
  "Agregar a Cotización"). Botón oscuro: negro con texto blanco.
  Botón fantasma: transparente con borde blanco (solo sobre fondo oscuro).
  Botón contorno: blanco con borde negro (sobre fondo claro).
- Las tarjetas muestran insignia de marca, nombre, marca · SKU, etiqueta de
  tensión, precio y los botones "Cotizar" (agrega a la cotización) y
  "Ficha técnica".
- El carrito se llama "Mi Cotización": no es una compra, es una solicitud
  de cotización por WhatsApp o correo.
- La página Cómo Comprar muestra los 4 pasos con iconos de línea naranja
  sobre círculo oscuro (documento con lupa, carrito con +, sobre con
  palomita, camión con CDMX) en el orden de la referencia, no con
  números.
- La página Catálogos muestra 12 tarjetas con foto real de producto de
  la tienda, título, descripción y botón naranja "Descargar PDF". El
  botón descarga `Catalogos/<marca>.pdf` si el archivo ya está subido
  (square-d.pdf, condumex.pdf, eaton.pdf, anclo.pdf, cadweld-erico.pdf,
  catusa.pdf, hubbell-burndy.pdf, tecnolite.pdf, rymco-poliflex.pdf,
  electrum-material-basico.pdf, electrum-sistemas-proteccion.pdf,
  otras-marcas.pdf); si no, avisa con un toast que se pida por WhatsApp
  — igual que las fichas técnicas. No se muestran tamaños de archivo
  inventados: los MB de la referencia no corresponden a archivos reales
  del repositorio.
- La página de categoría/lista (Productos, resultados de búsqueda) lleva
  una barra lateral a la izquierda: las 10 categorías (con la actual
  marcada), un botón "Ver todo" (los 122 productos) y un filtro por marca
  con casillas y conteos, que filtra la vista actual sin recargar. En
  móvil (≤980px) la barra no se apila arriba ni es un cajón lateral: el
  botón "Filtrar" despliega las categorías y el filtro por marca como un
  menú debajo del botón, igual que el selector de orden (se cierra con
  la ✕, tocando fuera, con Escape o al elegir una categoría; también se
  cierra si se desplaza la página). Junto a "Filtrar" hay un selector de
  orden — "Más vendidos" (los destacados primero, es el orden por
  defecto), "Precio: menor a mayor", "Precio: mayor a menor" y "Nombre:
  A a Z" — que ordena la vista actual sin recargar. El buscador del hero
  se quitó (el del encabezado sigue siendo el buscador del sitio).
- La hoja de estilos se carga versionada (`css/styles.css?v=N`): sube el
  número `v` cada vez que cambie el CSS, o los navegadores seguirán
  sirviendo la versión vieja.

## Desarrollo local

El sitio ya no depende de `fetch()` para el catálogo (va incluido en
`js/catalog-data.js`), así que también abre directo con doble clic, pero
para probarlo como se publica es mejor servirlo por HTTP. Desde la raíz del
repo:

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

o con Node:

```bash
npx serve .
```

## Publicación (GitHub Pages)

1. En GitHub: *Settings → Pages → Build and deployment → Deploy from a branch*.
2. Rama `main`, carpeta `/ (root)`. Guardar.
3. El sitio queda en `https://<usuario>.github.io/electrum/`.

Cada `git push` a `main` actualiza el sitio publicado.

## Tecnologías

- HTML + CSS + JavaScript vanilla, sin frameworks ni dependencias.
- Sin paso de compilación: lo que se ve en el repo es lo que se publica.
- Precios en MXN, carrito en memoria y cotización por WhatsApp o correo.

## Contacto

- WhatsApp: [55 7204 1452](https://wa.me/525572041452)
- Teléfono: 5518143584
- Correo: [cotizacion@electrumcdmx.es](mailto:cotizacion@electrumcdmx.es)
- Horario: lunes a viernes 8:00 am - 18:00 pm y sábado 8:30 am - 14:00 pm

Copyright ELECTRUM CDMX - 2026. Todos los derechos reservados.
