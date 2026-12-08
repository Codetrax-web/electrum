#!/usr/bin/env python3
"""Regenera js/catalog-data.js desde los JSON de data/.

Uso:  python3 tools/build-catalog-data.py
Se ejecuta desde la raíz del repo. El sitio lee el catálogo desde
js/catalog-data.js (sin fetch), así que después de editar cualquier
archivo en data/ hay que correr este script y subir el resultado.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORDER = ["tuberia", "cables", "gabinetes-cajas", "accesorios", "tableros",
         "centros-carga", "tierras", "transformadores", "luminaria", "placas",
         "proteccion", "automatizacion"]

data = []
total = 0
for key in ORDER:
    with open(os.path.join(ROOT, "data", key + ".json"), encoding="utf-8") as f:
        d = json.load(f)
    data.append(d)
    total += len(d["productos"])

out = ("/* Catálogo completo de Electrum CDMX, generado desde data/*.json.\n"
       "   No se edita a mano: para actualizarlo, edita los JSON y vuelve a\n"
       "   generar este archivo con: python3 tools/build-catalog-data.py */\n"
       "var CATALOG_DATA = " + json.dumps(data, ensure_ascii=False,
                                          separators=(",", ":")) + ";\n")
with open(os.path.join(ROOT, "js", "catalog-data.js"), "w",
          encoding="utf-8") as f:
    f.write(out)
print(f"{total} productos -> js/catalog-data.js ({len(out)} bytes)")
