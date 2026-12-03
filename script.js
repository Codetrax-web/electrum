(function(){
  "use strict";
  var money = function(n){ return "$" + n.toLocaleString("es-MX",{minimumFractionDigits:2, maximumFractionDigits:2}); };

  /* ---------- Product art (original line illustrations per type) ---------- */
  function art(kind){
    var s = 'fill="none" stroke="#33507e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
    var f = 'fill="#f26522"';
    var paths = {
      lamp: '<circle cx="50" cy="46" r="20" '+s+'/><circle cx="50" cy="46" r="8" '+f+' stroke="none"/><path d="M30 78h40M38 66h24" '+s+'/><path d="M50 14v8M24 24l6 6M76 24l-6 6" '+s+'/>',
      down: '<path d="M22 30h56l-8 14H30z" '+s+'/><circle cx="50" cy="60" r="13" '+s+'/><circle cx="50" cy="60" r="5" '+f+' stroke="none"/><path d="M38 84h24" '+s+'/>',
      foco: '<circle cx="50" cy="42" r="17" '+s+'/><path d="M42 24V14h16v10M43 66h14M45 74h10" '+s+'/><path d="M50 34v16M42 42h16" '+s+'/>',
      spot: '<path d="M16 22h68" '+s+'/><path d="M50 22v14" '+s+'/><rect x="34" y="36" width="32" height="26" rx="6" '+s+'/><circle cx="50" cy="49" r="7" '+f+' stroke="none"/><path d="M42 62l-6 14M58 62l6 14" '+s+'/>',
      tape: '<circle cx="50" cy="50" r="28" '+s+'/><circle cx="50" cy="50" r="11" '+s+'/><path d="M72 34c8 2 12 8 12 16" '+s+'/><rect x="76" y="48" width="12" height="18" rx="2" '+f+' stroke="none"/>',
      rod: '<path d="M50 8v66" '+s+'/><path d="M38 74h24l-12 18z" '+s+'/><path d="M36 22h28M36 34h28" '+s+'/><circle cx="50" cy="14" r="5" '+f+' stroke="none"/>',
      box: '<rect x="18" y="26" width="64" height="48" rx="4" '+s+'/><path d="M18 40h64M34 26v48" '+s+'/><circle cx="58" cy="57" r="6" '+s+'/>',
      bar: '<rect x="16" y="40" width="68" height="16" rx="3" '+s+'/><circle cx="28" cy="48" r="3.4" '+f+' stroke="none"/><circle cx="44" cy="48" r="3.4" '+f+' stroke="none"/><circle cx="60" cy="48" r="3.4" '+f+' stroke="none"/><circle cx="74" cy="48" r="3.4" '+f+' stroke="none"/><path d="M24 66h52" '+s+'/>',
      plate: '<rect x="30" y="14" width="40" height="72" rx="8" '+s+'/><circle cx="50" cy="38" r="8" '+s+'/><path d="M42 62h16M50 58v10" '+s+'/>',
      switch: '<rect x="30" y="14" width="40" height="72" rx="8" '+s+'/><rect x="41" y="32" width="18" height="30" rx="4" '+s+'/><circle cx="50" cy="47" r="4" '+f+' stroke="none"/>',
      cable: '<path d="M14 66c14-26 30 8 44-12 8-12 18-10 28-4" '+s+'/><path d="M14 78c14-26 30 8 44-12" '+s+'/><circle cx="82" cy="38" r="10" '+s+'/><circle cx="82" cy="38" r="4" '+f+' stroke="none"/>',
      spool: '<ellipse cx="50" cy="24" rx="26" ry="8" '+s+'/><path d="M24 24v44c0 4 12 8 26 8s26-4 26-8V24" '+s+'/><ellipse cx="50" cy="46" rx="26" ry="8" '+s+'/><circle cx="50" cy="24" r="4" '+f+' stroke="none"/>',
      pipe: '<path d="M12 38h56a10 10 0 0 1 10 10v30" '+s+'/><path d="M12 54h44a10 10 0 0 1 6 3" '+s+'/><circle cx="78" cy="84" r="6" '+s+'/>',
      hub: '<circle cx="50" cy="50" r="24" '+s+'/><circle cx="50" cy="50" r="12" '+s+'/><path d="M50 18v10M50 72v10M18 50h10M72 50h10" '+s+'/><circle cx="50" cy="50" r="4" '+f+' stroke="none"/>',
      profile: '<path d="M20 24v52M80 24v52M20 38h60M20 62h60" '+s+'/><circle cx="34" cy="50" r="3.4" '+f+' stroke="none"/><circle cx="50" cy="50" r="3.4" '+f+' stroke="none"/><circle cx="66" cy="50" r="3.4" '+f+' stroke="none"/>',
      clamp: '<path d="M26 30a28 28 0 0 1 48 0v14H26z" '+s+'/><path d="M26 56h48M38 44v26M62 44v26" '+s+'/><rect x="42" y="70" width="16" height="10" rx="2" '+f+' stroke="none"/>',
      nut: '<path d="M50 16l24 14v28L50 86 26 58V30z" '+s+'/><circle cx="50" cy="51" r="12" '+s+'/>'
    };
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' + (paths[kind] || paths.box) + '</svg>';
  }

  /* ---------- Data ---------- */
  var P = function(name, price, cat, kind, brand){ return {name:name, price:price, cat:cat, kind:kind, brand:brand||""}; };
  var products = [
    /* Novedades + Iluminación */
    P("LÁMPARA DE PISO EMPOTRABLE 5 W JLEP-5 JWJ",333.66,"iluminacion","lamp","JWJ"),
    P("LÁMPARA DE PISO SIN ESTACA 12 W JLLE-12N JWJ",239.36,"iluminacion","lamp","JWJ"),
    P("ARBONTANTE DE PARED 3 W JPAA0301 JWJ",146.07,"iluminacion","lamp","JWJ"),
    P("LÁMPARA LED DE SOBREPONER 24 W JLSR24 JWJ",328.96,"iluminacion","down","JWJ"),
    P("LÁMPARA LED DE SOBREPONER 12 W JLSR12 JWJ",161.51,"iluminacion","down","JWJ"),
    P("DOWNLIGHT DIRIGIBLE 12 W JLB12 JWJ",90.00,"iluminacion","down","JWJ"),
    P("DOWNLIGHT DIRIGIBLE 6 W JLB6 JWJ",90.00,"iluminacion","down","JWJ"),
    P("DOWNLIGHT LED SLIM 9 W JLPR9 JWJ",123.52,"iluminacion","down","JWJ"),
    P("DOWNLIGHT LED SLIM 6 W JLPR6 JWJ",92.63,"iluminacion","down","JWJ"),
    P("FOCO LED 48 W JLT-48 JWJ",274.33,"iluminacion","foco","JWJ"),
    P("FOCO LED 40 W JLT-40 JWJ",186.44,"iluminacion","foco","JWJ"),
    P("LÁMPARA SPOT RIEL AVOIR TECNOLITE",629.28,"iluminacion","spot","TECNOLITE"),
    /* Lo más buscado (extra) */
    P("CINTA PARA AISLAR DE VINIL NEGRO, TEMFLEX 1600",38.90,"accesorios","tape","TEMFLEX"),
    P("VARILLA TIPO COPPERWELD 1/2\" x 3.00 m S/PROTOCOLO, AME1/2-3E AMESA",308.95,"tierras","rod","AMESA"),
    P("REGISTRO DE FIBRA DE VIDRIO TIPO ALBAÑAL 31 X 90 cm, AME149 AMESA",2201.17,"gabinetes-cajas","box","AMESA"),
    P("KIT BARRA UNIÓN Cu 1/4\" x 2\" x 7 7/8\", TGBUSG10-FA TOTAL GROUND",1522.01,"tierras","bar","TOTAL GROUND"),
    P("TAPÓN CIEGO ANTRACITA, N2100AN ZENIT",60.20,"placas","plate","ZENIT"),
    P("APAGADOR ESCALERA ANTRACITA, N2102AN ZENIT",199.39,"placas","switch","ZENIT"),
    /* Cables */
    P("CABLE THW-LS/THHW-LS RoHS 12 AWG ROJO IUSA",1893.90,"cables","spool","IUSA"),
    P("CABLE AL DRS XLP CUÁDRUPLEX 3 x 350 KCM + 1 x 4/0 AWG, VIAKON (PRECIO POR METRO)",625.90,"cables","cable","VIAKON"),
    P("CABLE AL DRS XLP CUÁDRUPLEX 3 x 3/0 + 1 x 1/0 AWG, VIAKON (PRECIO POR METRO)",249.90,"cables","cable","VIAKON"),
    P("CABLE AL DRS XLP CUÁDRUPLEX 3 x 1/0 + 1 x 2 AWG, VIAKON (PRECIO POR METRO)",178.90,"cables","cable","VIAKON"),
    P("CABLE DE ALUMINIO XLP-RA 15 KV 3/0 AWG, VIAKON (PRECIO POR METRO)",188.90,"cables","cable","VIAKON"),
    P("CABLE DE ALUMINIO XLP-RA 15 KV 1/0 AWG, VIAKON (PRECIO POR METRO)",146.90,"cables","cable","VIAKON"),
    P("CABLE CU DESNUDO 2/0 AWG KOBREX (POR METRO)",323.90,"cables","cable","KOBREX"),
    P("CABLE CU DESNUDO 1/0 AWG KOBREX (POR METRO)",261.90,"cables","cable","KOBREX"),
    P("CABLE CU DESNUDO 2 AWG KOBREX (POR METRO)",160.90,"cables","cable","KOBREX"),
    P("CABLE CU DESNUDO 4 AWG KOBREX (POR METRO)",100.90,"cables","cable","KOBREX"),
    P("CABLE CU DESNUDO 6 AWG KOBREX (POR METRO)",63.90,"cables","cable","KOBREX"),
    P("CABLE DE Cu DESNUDO 2/0 AWG, POR METRO, CONDUMEX",312.90,"cables","cable","CONDUMEX"),
    /* Tubería */
    P("CONECTOR HUB TIPO MYERS 1\" (25 mm) ANCLO",115.28,"tuberia","hub","ANCLO"),
    P("CONECTOR HUB TIPO MYERS 3/4\" (19 mm) ANCLO",75.61,"tuberia","hub","ANCLO"),
    P("CONECTOR HUB TIPO MYERS 1/2\" (13 mm) ANCLO",59.99,"tuberia","hub","ANCLO"),
    P("PERFIL UNICANAL PERFORADO C16 - VERDE 4 x 4 cm x 3.00 m UOE4X4 ANCLO",397.52,"tuberia","profile","ANCLO"),
    P("PERFIL UNICANAL PERFORADO C16 - VERDE 4 x 2 cm x 3.00 m UOE4X2 ANCLO",286.96,"tuberia","profile","ANCLO"),
    P("PERFIL UNICANAL SÓLIDO C16 - VERDE 4 x 4 cm x 3.00 m USE4X4 ANCLO",397.52,"tuberia","profile","ANCLO"),
    P("PERFIL UNICANAL SÓLIDO C16 - VERDE 4 x 2 cm x 3.00 m USE4X2 ANCLO",302.81,"tuberia","profile","ANCLO"),
    P("CONTRATUERCA CUERDA NPS 32 mm (1 1/4\"), CON-X",4.98,"tuberia","nut","CON-X"),
    P("ABRAZADERA UNICANAL 32 mm (1 1/4\")",16.01,"tuberia","clamp","ANCLO"),
    P("ABRAZADERA UNICANAL 25 mm (1\")",10.17,"tuberia","clamp","ANCLO"),
    P("ABRAZADERA UNICANAL 19 mm (3/4\")",9.62,"tuberia","clamp","ANCLO"),
    P("ABRAZADERA UNICANAL 13 mm (1/2\")",7.72,"tuberia","clamp","ANCLO")
  ];
  products.forEach(function(p,i){ p.id = i; });

  var novedades = [products[0], products[1]];
  var buscadoNames = [
    "CINTA PARA AISLAR DE VINIL NEGRO, TEMFLEX 1600",
    "VARILLA TIPO COPPERWELD 1/2\" x 3.00 m S/PROTOCOLO, AME1/2-3E AMESA",
    "REGISTRO DE FIBRA DE VIDRIO TIPO ALBAÑAL 31 X 90 cm, AME149 AMESA",
    "KIT BARRA UNIÓN Cu 1/4\" x 2\" x 7 7/8\", TGBUSG10-FA TOTAL GROUND",
    "LÁMPARA LED DE SOBREPONER 24 W JLSR24 JWJ",
    "DOWNLIGHT DIRIGIBLE 12 W JLB12 JWJ",
    "TAPÓN CIEGO ANTRACITA, N2100AN ZENIT",
    "APAGADOR ESCALERA ANTRACITA, N2102AN ZENIT"
  ];
  var buscado = buscadoNames.map(function(n){ return products.find(function(p){ return p.name===n; }); }).filter(Boolean);

  var catInfo = {
    "iluminacion": {title:"Iluminación", desc:"Iluminación comercial, industrial y residencial: lámparas, downlights, focos LED y spots de riel."},
    "cables": {title:"Cables", desc:"Cables de baja y media tensión, desnudo, uso rudo y duplex (POT) de las marcas IUSA, Viakon, Kobrex y Condumex. Varios precios son por metro."},
    "tuberia": {title:"Tubería y Canalización", desc:"Tubo conduit pared delgada y gruesa, tubos flexibles, PVC, perfiles unicanal y accesorios de soportería Anclo."},
    "accesorios": {title:"Accesorios para Instalación Eléctrica", desc:"Cinchos, cintas, fusibles, taquetes y conectores, empalmes y terminales termocontráctiles, fotoceldas, sensores y medición."},
    "gabinetes-cajas": {title:"Gabinetes, Cajas, Registros y Accesorios", desc:"Cajas, registros y accesorios, condulets, gabinetes Himel y bases de medidor."},
    "gabinetes-tableros": {title:"Gabinetes & Tableros", desc:"Gabinetes para interruptores PowerPact y tableros de alumbrado BTN, NF y NQ."},
    "centros-carga": {title:"Centros de Carga y Dispositivos de Protección", desc:"Centros de carga, centros de carga QO, interruptores de seguridad, breakers atornillables y enchufables e interruptores industriales HDA, HDL, JDA y JDL."},
    "tierras": {title:"Sistema de Tierras", desc:"Conexiones exotérmicas, compuestos, conectores mecánicos y a compresión, electrodos (varillas) y barras de tierra."},
    "transformadores": {title:"Transformadores", desc:"Transformadores tipo pedestal y seco, y accesorios para redes subterráneas Elastimold y Chardon."},
    "placas": {title:"Placas, Contactos & Artefactos de Conexión", desc:"Bticino (Quinziño Go, Living Light), Estevez (Status, Zenit), dispositivos Eaton Arrow Hart y Hubbell Wiring Device-Kellems."}
  };

  var families = [
    {key:"tuberia", name:"Tubería y Canalización", subs:"Tubo Conduit Pared Delgada · Tubo Conduit Pared Gruesa · Tubos Flexibles Metálicos y Plásticos (Tubo Flexible, Tubo Licuatite, Tubos Corrugados) · Tubo de PVC (Ligero, Pesado) · Perfiles · Accesorios & Soportería"},
    {key:"cables", name:"Cables", subs:"Baja Tensión · Media Tensión · Desnudo · Uso Rudo · Cable Duplex (POT)"},
    {key:"gabinetes-cajas", name:"Gabinetes, Cajas, Registros y Accesorios", subs:"Cajas, Registros y Accesorios · Condulets · Gabinetes Himel · Bases de Medidor"},
    {key:"accesorios", name:"Accesorios para Instalación Eléctrica", subs:"Cinchos · Cintas · Fusibles · Taquetes & Conectores · Empalmes & Terminales Termocontráctiles · Fotoceldas & Sensores de Movimiento · Medición"},
    {key:"gabinetes-tableros", name:"Gabinetes & Tableros", subs:"Gabinetes para Interruptores PowerPact · Tableros (Alumbrado BTN, Alumbrado NF, Alumbrado NQ)"},
    {key:"centros-carga", name:"Centros de Carga y Dispositivos Protección", subs:"Centros de Carga · Centros de Carga QO · Interruptores de Seguridad · Interruptores (Breakers) (Atornillables, Enchufables) · Interruptores Industriales (HDA, HDL, JDA, JDL)"},
    {key:"tierras", name:"Sistema de Tierras", subs:"Conexiones Exotérmicas · Compuestos · Conectores Mecánicos · Conectores a Compresión · Electrodos (Varillas) & Barras de Tierra"},
    {key:"transformadores", name:"Transformadores", subs:"Pedestal · Seco · Accesorios para Redes Subterráneas (Elastimold, Chardon)"},
    {key:"iluminacion", name:"Iluminación", subs:"Comercial · Industrial · Residencial"},
    {key:"placas", name:"Placas, Contactos & Artefactos de Conexión", subs:"Bticino (Quinziño Go, Living Light) · Estevez (Status, Zenit) · Dispositivos de Entrada Recta (Eaton Arrow Hart) · Dispositivos con Seguro de Media Vuelta (Eaton Arrow Hart, Hubbell Wiring Device-Kellems) · Placas Uso Industrial & Comercial (Eaton Arrow Hart)"}
  ];

  /* ---------- Rendering ---------- */
  function esc(t){ return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); }
  function cardHTML(p, tag){
    return '<article class="card"><div class="art">' + (tag ? '<span class="tag">'+tag+'</span>' : '') + art(p.kind) +
      '</div><div class="body"><div class="brandline">'+esc(p.brand||"Electrum")+'</div><h3>'+esc(p.name)+'</h3>' +
      '<div class="price">'+money(p.price)+' <small>MXN</small></div>' +
      '<button class="addbtn" data-add="'+p.id+'">Agregar al carrito</button></div></article>';
  }
  function renderGrid(el, list, tag){
    el.innerHTML = list.map(function(p){ return cardHTML(p, tag); }).join("");
  }
  renderGrid(document.getElementById("gridNovedades"), novedades, "Nuevo");
  renderGrid(document.getElementById("gridBuscado"), buscado, "");

  document.getElementById("brandStrip").innerHTML = [
    ["SQUARE D","by Schneider Electric","blue"],["ERICO","CADWELD","red"],["IUSA","","teal"],["CONDUMEX","","blue"],
    ["VIAKON","",""],["ANCLO","","red"],["TECNOLITE","","teal"],["HUBBELL","","blue"],["KOBREX","",""],["BTICINO","","red"]
  ].map(function(b){ return '<span class="brand-chip '+b[2]+'">'+b[0]+(b[1]?'<small>'+b[1]+'</small>':'')+'</span>'; }).join("");

  document.getElementById("famGrid").innerHTML = families.map(function(f){
    return '<div class="fam"><h3>'+esc(f.name)+'</h3><p>'+esc(f.subs)+'</p><button data-cat="'+f.key+'">Ver productos</button></div>';
  }).join("");

  document.getElementById("dropPanel").innerHTML = families.map(function(f){
    return '<a href="#" data-cat="'+f.key+'">'+esc(f.name)+'</a><span class="subs">'+esc(f.subs)+'</span>';
  }).join("");

  var catalogs = [
    ["Catálogos Generales Electrum","Material Básico — el catálogo esencial de material eléctrico."],
    ["Catálogos Generales Electrum","Sistemas y Protección — tableros, interruptores y protección."],
    ["Anclo","Tubería, canalización, perfiles unicanal y soportería."],
    ["Cadweld Erico","Conexiones exotérmicas y sistema de tierras."],
    ["Catusa","Canalización y accesorios de instalación."],
    ["Condumex","Cables de energía, baja y media tensión."],
    ["Square D","Centros de carga, tableros e interruptores."],
    ["Hubbell & Burndy","Conectores, dispositivos de conexión y accesorios."],
    ["Tecnolite","Iluminación residencial, comercial e industrial."],
    ["Rymco & Poliflex","Tubería y canalización flexible."],
    ["Otras Líderes del Sector","Más marcas del catálogo Electrum CDMX."]
  ];
  document.getElementById("catGrid").innerHTML = catalogs.map(function(c){
    var msg = encodeURIComponent("Hola, me interesa el catálogo de " + c[0] + " (" + c[1] + ")");
    return '<div class="cat-card"><h3>'+esc(c[0])+'</h3><p>'+esc(c[1])+'</p><a href="https://wa.me/525572041452?text='+msg+'" target="_blank" rel="noopener">Solicitar catálogo →</a></div>';
  }).join("");

  /* ---------- Navigation ---------- */
  var pages = ["home","cat","quienes","comprar","contacto","faq","catalogos"];
  function showPage(id){
    pages.forEach(function(p){ document.getElementById("page-"+p).classList.toggle("on", p===id); });
    document.querySelectorAll(".menu a[data-nav]").forEach(function(a){ a.classList.toggle("active", a.getAttribute("data-nav")===id); });
    document.getElementById("mainMenu").classList.remove("open");
    document.getElementById("dropLi").classList.remove("open");
    window.scrollTo({top:0, behavior:"smooth"});
  }
  function showCategory(key, titleOverride, descOverride, listOverride){
    var info = catInfo[key] || {title: titleOverride || "Productos", desc: descOverride || ""};
    var list = listOverride || products.filter(function(p){ return p.cat===key; });
    document.getElementById("catTitle").textContent = titleOverride || info.title;
    document.getElementById("catCrumb").textContent = titleOverride || info.title;
    document.getElementById("catDesc").textContent = descOverride || info.desc;
    renderGrid(document.getElementById("gridCat"), list, "");
    document.getElementById("catEmpty").style.display = list.length ? "none" : "block";
    if(!list.length && catInfo[key]){
      document.getElementById("catEmpty").textContent = "Esta familia se cotiza sobre pedido. Escríbenos por WhatsApp al 55 7204 1452 o a cotizacion@electrumcdmx.es y te enviamos precio y disponibilidad hoy mismo.";
      document.getElementById("catEmpty").style.display = "block";
    }
    showPage("cat");
  }
  document.addEventListener("click", function(e){
    var nav = e.target.closest("[data-nav]");
    if(nav){ e.preventDefault(); showPage(nav.getAttribute("data-nav")); return; }
    var cat = e.target.closest("[data-cat]");
    if(cat){ e.preventDefault(); showCategory(cat.getAttribute("data-cat")); return; }
    var add = e.target.closest("[data-add]");
    if(add){ addToCart(parseInt(add.getAttribute("data-add"),10), add); }
  });
  document.getElementById("dropBtn").addEventListener("click", function(e){
    e.stopPropagation();
    document.getElementById("dropLi").classList.toggle("open");
  });
  document.addEventListener("click", function(e){
    if(!e.target.closest("#dropLi")) document.getElementById("dropLi").classList.remove("open");
  });
  document.getElementById("burger").addEventListener("click", function(){
    document.getElementById("mainMenu").classList.toggle("open");
  });

  /* ---------- Search ---------- */
  function norm(t){ return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
  document.getElementById("searchForm").addEventListener("submit", function(e){
    e.preventDefault();
    var q = norm(document.getElementById("searchInput").value.trim());
    if(!q) return;
    var hits = products.filter(function(p){ return norm(p.name + " " + p.brand).indexOf(q) !== -1; });
    showCategory(null, "Resultados para: " + document.getElementById("searchInput").value.trim(),
      hits.length ? hits.length + " producto(s) encontrado(s) en el catálogo." : "", hits);
    if(!hits.length) document.getElementById("catEmpty").style.display = "block";
  });

  /* ---------- Cart (in-memory) ---------- */
  var cart = {}; /* id -> qty */
  function cartCount(){ return Object.keys(cart).reduce(function(s,k){ return s+cart[k]; },0); }
  function cartTotal(){ return Object.keys(cart).reduce(function(s,k){ return s + products[k].price*cart[k]; },0); }
  function refreshCart(){
    var n = cartCount(), t = cartTotal();
    document.getElementById("cartCount").textContent = n;
    document.getElementById("cartBarText").textContent = n + (n===1?" producto · ":" productos · ") + "Total: " + money(t) + " MXN";
    document.getElementById("cartBar").classList.toggle("on", n>0);
    var box = document.getElementById("cartItems");
    if(!n){ box.innerHTML = '<p style="color:var(--muted);font-size:14px">Tu carrito está vacío. Agrega productos con el botón “Agregar al carrito”.</p>'; }
    else{
      box.innerHTML = Object.keys(cart).map(function(k){
        var p = products[k];
        return '<div class="cart-item"><div><b>'+esc(p.name)+'</b><br><span style="color:var(--muted)">'+cart[k]+' × '+money(p.price)+'</span></div><div style="text-align:right"><div>'+money(p.price*cart[k])+'</div><button class="rm" data-rm="'+k+'">Quitar</button></div></div>';
      }).join("");
    }
    document.getElementById("cartTotal").textContent = money(t) + " MXN";
    var lines = Object.keys(cart).map(function(k){ return "• " + products[k].name + " x" + cart[k] + " — " + money(products[k].price*cart[k]); });
    document.getElementById("cartQuote").href = "https://wa.me/525572041452?text=" + encodeURIComponent("Hola, quiero cotizar estos productos de Electrum CDMX:\n" + lines.join("\n") + "\nTotal: " + money(t) + " MXN");
  }
  function addToCart(id, btn){
    cart[id] = (cart[id]||0) + 1;
    refreshCart();
    if(btn){ var old = btn.textContent; btn.textContent = "✓ Agregado"; btn.classList.add("added"); setTimeout(function(){ btn.textContent = old; btn.classList.remove("added"); }, 1100); }
  }
  document.getElementById("cartItems").addEventListener("click", function(e){
    var rm = e.target.closest("[data-rm]");
    if(rm){ delete cart[rm.getAttribute("data-rm")]; refreshCart(); }
  });
  function openCart(){ refreshCart(); document.getElementById("cartModal").classList.add("on"); }
  document.getElementById("cartLink").addEventListener("click", function(e){ e.preventDefault(); openCart(); });
  document.getElementById("cartBarBtn").addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", function(){ document.getElementById("cartModal").classList.remove("on"); });
  document.getElementById("cartModal").addEventListener("click", function(e){ if(e.target===this) this.classList.remove("on"); });
  refreshCart();

  /* ---------- Contact form -> mailto ---------- */
  document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    var f = new FormData(this);
    var body = "Nombre: " + f.get("nombre") + "\nCorreo: " + f.get("correo") + "\nTeléfono: " + (f.get("telefono")||"") + "\n\nMensaje:\n" + f.get("mensaje");
    document.getElementById("formOk").classList.add("on");
    window.location.href = "mailto:cotizacion@electrumcdmx.es?subject=" + encodeURIComponent("Cotización — " + f.get("nombre")) + "&body=" + encodeURIComponent(body);
  });

  /* ---------- Rotating top bar ---------- */
  var msgs = [
    "MATERIAL ELÉCTRICO DE MEDIA Y BAJA TENSIÓN | COTIZA EN LÍNEA",
    "¡TUS IDEAS, NUESTRAS SOLUCIONES! COTIZA Y COMPRA EN UN SOLO CLIC A cotizacion@electrumcdmx.es",
    "OPTIMIZA TU EXPERIENCIA DE COMPRA: ENVÍO GRATUITO EN LA CDMX CON UNA COMPRA MÍNIMA DE $ 4,999.99"
  ];
  var mi = 0, topEl = document.getElementById("topMsg");
  setInterval(function(){
    topEl.classList.add("fade");
    setTimeout(function(){ mi = (mi+1)%msgs.length; topEl.textContent = msgs[mi]; topEl.classList.remove("fade"); }, 460);
  }, 4200);
})();
