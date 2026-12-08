(function(){
  "use strict";
  var money = function(n){ n = Number(n) || 0; return "$" + n.toLocaleString("es-MX",{minimumFractionDigits:2, maximumFractionDigits:2}); };

  /* ---------- Product art (fallback illustration if a photo fails to load) ---------- */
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
  var fallbackKind = {"iluminacion":"lamp", "cables":"cable", "tuberia":"pipe", "gabinetes-tableros":"box"};
  window.imgFallback = function(img, cat){
    var d = img.parentNode;
    if(d) d.innerHTML = art(fallbackKind[cat] || "box");
  };

  /* ---------- Data: catálogo incluido en la página (js/catalog-data.js) ---------- */
  var products = [];
  var productsById = {};
  var dataLoaded = false;
  var novedades = [];
  var buscado = [];

  var catInfo = {
    "iluminacion": {title:"Iluminación", short:"Iluminación", desc:"Iluminación comercial, industrial y residencial: lámparas, downlights, focos LED y spots de riel."},
    "cables": {title:"Cables", short:"Cables", desc:"Cables de baja y media tensión, desnudo, uso rudo y duplex (POT) de las marcas IUSA, Viakon, Kobrex y Condumex. Varios precios son por metro."},
    "tuberia": {title:"Tubería y Canalización", short:"Tubería", desc:"Tubo conduit pared delgada y gruesa, tubos flexibles, PVC, perfiles unicanal y accesorios de soportería Anclo."},
    "accesorios": {title:"Accesorios para Instalación Eléctrica", short:"Accesorios", desc:"Cinchos, cintas, fusibles, taquetes y conectores, empalmes y terminales termocontráctiles, fotoceldas, sensores y medición."},
    "gabinetes-cajas": {title:"Gabinetes, Cajas, Registros y Accesorios", short:"Gabinetes", desc:"Cajas, registros y accesorios, condulets, gabinetes Himel y bases de medidor."},
    "gabinetes-tableros": {title:"Gabinetes & Tableros", short:"Tableros", desc:"Gabinetes para interruptores PowerPact y tableros de alumbrado BTN, NF y NQ."},
    "centros-carga": {title:"Centros de Carga y Dispositivos de Protección", short:"Centros de carga", desc:"Centros de carga, centros de carga QO, interruptores de seguridad, breakers atornillables y enchufables e interruptores industriales HDA, HDL, JDA y JDL."},
    "tierras": {title:"Sistema de Tierras", short:"Tierras", desc:"Conexiones exotérmicas, compuestos, conectores mecánicos y a compresión, electrodos (varillas) y barras de tierra."},
    "transformadores": {title:"Transformadores", short:"Transformadores", desc:"Transformadores tipo pedestal y seco, y accesorios para redes subterráneas Elastimold y Chardon."},
    "placas": {title:"Placas, Contactos & Artefactos de Conexión", short:"Placas", desc:"Bticino (Quinziño Go, Living Light), Estevez (Status, Zenit), dispositivos Eaton Arrow Hart y Hubbell Wiring Device-Kellems."}
  };

  var families = [
    {key:"tuberia", name:"Tubería y Canalización", subs:"Tubo Conduit Pared Delgada · Tubo Conduit Pared Gruesa · Tubos Flexibles Metálicos y Plásticos (Tubo Flexible, Tubo Licuatite, Tubos Corrugados) · Tubo de PVC (Ligero, Pesado) · Perfiles · Accesorios & Soportería", tag:"Tubo conduit y charolas", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>'},
    {key:"cables", name:"Cables", subs:"Baja Tensión · Media Tensión · Desnudo · Uso Rudo · Cable Duplex (POT)", tag:"Cables y alambres", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7V3"/><path d="M15 7V3"/><path d="M7 7h10v4a5 5 0 0 1-10 0V7z"/><path d="M12 16v5"/></svg>'},
    {key:"gabinetes-cajas", name:"Gabinetes, Cajas, Registros y Accesorios", subs:"Cajas, Registros y Accesorios · Condulets · Gabinetes Himel · Bases de Medidor", tag:"Cajas, registros y condulets", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>'},
    {key:"accesorios", name:"Accesorios para Instalación Eléctrica", subs:"Cinchos · Cintas · Fusibles · Taquetes & Conectores · Empalmes & Terminales Termocontráctiles · Fotoceldas & Sensores de Movimiento · Medición", tag:"Cinchos, cintas y conectores", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'},
    {key:"gabinetes-tableros", name:"Gabinetes & Tableros", subs:"Gabinetes para Interruptores PowerPact · Tableros (Alumbrado BTN, Alumbrado NF, Alumbrado NQ)", tag:"Tableros de alumbrado", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>'},
    {key:"centros-carga", name:"Centros de Carga y Dispositivos Protección", subs:"Centros de Carga · Centros de Carga QO · Interruptores de Seguridad · Interruptores (Breakers) (Atornillables, Enchufables) · Interruptores Industriales (HDA, HDL, JDA, JDL)", tag:"Centros de carga y tableros", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="2.6" fill="currentColor" stroke="none"/></svg>'},
    {key:"tierras", name:"Sistema de Tierras", subs:"Conexiones Exotérmicas · Compuestos · Conectores Mecánicos · Conectores a Compresión · Electrodos (Varillas) & Barras de Tierra", tag:"Pararrayos y conexiones", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>'},
    {key:"transformadores", name:"Transformadores", subs:"Pedestal · Seco · Accesorios para Redes Subterráneas (Elastimold, Chardon)", tag:"Transformadores y redes", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'},
    {key:"iluminacion", name:"Iluminación", subs:"Comercial · Industrial · Residencial", tag:"Led, focos y luminarias", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z"/></svg>'},
    {key:"placas", name:"Placas, Contactos & Artefactos de Conexión", subs:"Bticino (Quinziño Go, Living Light) · Estevez (Status, Zenit) · Dispositivos de Entrada Recta (Eaton Arrow Hart) · Dispositivos con Seguro de Media Vuelta (Eaton Arrow Hart, Hubbell Wiring Device-Kellems) · Placas Uso Industrial & Comercial (Eaton Arrow Hart)", tag:"Contactos y conectores", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="9" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.1" fill="currentColor" stroke="none"/></svg>'},
    {key:"proteccion", name:"Equipo de Protección Personal", subs:"Alta visibilidad", tag:"Alta visibilidad", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 17a8 8 0 0 1 16 0\"/><path d=\"M2 17h20\"/><path d=\"M12 9v3\"/></svg>'},
    {key:"automatizacion", name:"Automatización y Control Industrial", subs:"Botones pulsadores · Selectores", tag:"Botones y selectores", tint:"#111111", ink:"#FF6A00", icon:'<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"4\" y1=\"21\" x2=\"4\" y2=\"14\"/><line x1=\"4\" y1=\"10\" x2=\"4\" y2=\"3\"/><line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"3\"/><line x1=\"20\" y1=\"21\" x2=\"20\" y2=\"16\"/><line x1=\"20\" y1=\"12\" x2=\"20\" y2=\"3\"/><line x1=\"1\" y1=\"14\" x2=\"7\" y2=\"14\"/><line x1=\"9\" y1=\"8\" x2=\"15\" y2=\"8\"/><line x1=\"17\" y1=\"16\" x2=\"23\" y2=\"16\"/></svg>'}
  ];

  /* ---------- Rendering ---------- */
  function esc(t){ return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); }
  function catName(key){ return (catInfo[key] && catInfo[key].title) || "Productos"; }
  function catShort(key){ return (catInfo[key] && catInfo[key].short) || catName(key); }
  function cardHTML(p){
    var img = p.imagen
      ? '<img src="'+esc(p.imagen)+'" alt="'+esc(p.nombre)+'" loading="lazy" onerror="imgFallback(this,\''+esc(p.cat)+'\')">'
      : art(fallbackKind[p.cat] || "box");
    var badge = p.marca ? '<span class="brand-badge">'+esc(p.marca)+'</span>' : '';
    var specs = [p.marca||"", "SKU "+(p.sku||p.id)].filter(Boolean).join(" · ");
    return '<article class="card"><div class="art" data-detail="'+esc(p.id)+'">' + badge + img +
      '</div><div class="body"><h3 data-detail="'+esc(p.id)+'">'+esc(p.nombre)+'</h3>' +
      '<div class="card-specs">'+esc(specs)+'</div>' +
      (p.tension ? '<div class="card-tags"><span class="tag">'+esc(p.tension)+'</span></div>' : '') +
      '<div class="price">'+money(p.price)+' <small>MXN</small></div>' +
      '</div></article>';
  }
  function renderGrid(el, list){
    el.innerHTML = list.map(function(p){ return cardHTML(p); }).join("");
  }
  function renderCatalog(){
    renderGrid(document.getElementById("gridNovedades"), novedades);
    renderGrid(document.getElementById("gridBuscado"), buscado);
  }
  function renderCatalogError(){
    var msg = '<p class="empty-msg">No se pudo cargar el catálogo. Revisa tu conexión o abre el sitio desde GitHub Pages o un servidor local.</p>';
    document.getElementById("gridNovedades").innerHTML = msg;
    document.getElementById("gridBuscado").innerHTML = msg;
  }

  function loadCatalog(){
    try {
      (window.CATALOG_DATA || []).forEach(function(file){
        var cat = file.categoria.id;
        file.productos.forEach(function(p){
          p.cat = cat;
          /* El JSON trae el precio como "precio"; el resto del código lo
             lee como "price". Se normaliza aquí para no tocar los JSON. */
          if(p.price === undefined && p.precio !== undefined) p.price = p.precio;
          /* Índice de búsqueda: todo lo cargado en los JSON para este
             producto — nombre, marca, SKU, categoría, subcategorías,
             descripción de la categoría, unidad y precio. */
          var fam = families.find(function(f){ return f.key===cat; });
          var info = catInfo[cat] || {};
          var tension = (file.categoria.tension||"");
          p.tension = tension;
          p._search = norm([p.nombre, p.marca||"", p.id, info.title||"", info.short||"", info.desc||"", fam ? fam.subs : "", p.unidad||"", String(p.price), tension].join(" "));
          products.push(p);
          productsById[p.id] = p;
        });
      });
      if(!products.length) throw new Error("Catálogo vacío");
      novedades = products.filter(function(p){ return p.novedad; });
      buscado = products.filter(function(p){ return p.destacado; });
      dataLoaded = true;
      renderCatalog();
    } catch(e){
      renderCatalogError();
    }
  }

  /* ---------- Carrusel de marcas (banners de la tienda, avance automático) ---------- */
  var brandBanners = window.BRAND_BANNERS || [];
  var carIndex = 0, carTimer = null, carSwiped = false;
  var carTrack = document.getElementById("carTrack");
  var carDots = document.getElementById("carDots");
  var carousel = document.getElementById("brandCarousel");
  carTrack.innerHTML = brandBanners.map(function(b, i){
    return '<a class="car-slide" href="#" data-brand-search="' + esc(b.q) + '" aria-label="Ver productos ' + esc(b.name) + '"><img src="' + esc(b.img) + '" srcset="' + esc(b.img640) + ' 640w, ' + esc(b.img) + ' 1024w, ' + esc(b.img1920) + ' 1920w" sizes="(max-width:640px) 100vw, 1240px" alt="' + esc(b.name) + '" loading="' + (i === 0 ? "eager" : "lazy") + '"></a>';
  }).join("");
  carDots.innerHTML = brandBanners.map(function(b, i){
    return '<button data-dot="' + i + '" aria-label="Marca ' + (i+1) + ": " + esc(b.name) + '"></button>';
  }).join("");
  function carGo(i){
    carIndex = (i + brandBanners.length) % brandBanners.length;
    carTrack.style.transform = "translateX(-" + (carIndex*100) + "%)";
    Array.prototype.forEach.call(carDots.children, function(d, j){ d.classList.toggle("on", j === carIndex); });
  }
  function carStop(){ if(carTimer){ clearInterval(carTimer); carTimer = null; } }
  function carAuto(){ carStop(); carTimer = setInterval(function(){ carGo(carIndex + 1); }, 4500); }
  document.getElementById("carPrev").addEventListener("click", function(){ carGo(carIndex - 1); carAuto(); });
  document.getElementById("carNext").addEventListener("click", function(){ carGo(carIndex + 1); carAuto(); });
  carDots.addEventListener("click", function(e){
    var d = e.target.closest("[data-dot]");
    if(d){ carGo(Number(d.getAttribute("data-dot"))); carAuto(); }
  });
  carousel.addEventListener("mouseenter", carStop);
  carousel.addEventListener("mouseleave", carAuto);
  document.addEventListener("visibilitychange", function(){ if(document.hidden) carStop(); else carAuto(); });
  var touchX = null;
  carousel.addEventListener("touchstart", function(e){ touchX = e.changedTouches[0].clientX; carStop(); }, {passive:true});
  carousel.addEventListener("touchend", function(e){
    if(touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if(Math.abs(dx) > 40){ carGo(carIndex + (dx < 0 ? 1 : -1)); carSwiped = true; setTimeout(function(){ carSwiped = false; }, 100); }
    touchX = null;
    carAuto();
  }, {passive:true});
  carGo(0);
  carAuto();

  document.getElementById("famGrid").innerHTML = families.map(function(f){
    return '<a class="fam" href="#/categoria/'+f.key+'" data-cat="'+f.key+'"><span class="fam-ico" style="background:'+f.tint+';color:'+f.ink+'">'+f.icon+'</span><h3>'+esc(f.name)+'</h3><p>'+esc(f.tag)+'</p></a>';
  }).join("");

  document.getElementById("dropPanel").innerHTML = families.map(function(f){
    return '<a href="#/categoria/'+f.key+'" data-cat="'+f.key+'">'+esc(f.name)+'<span class="subs">'+esc(f.subs)+'</span></a>';
  }).join("");

  var catalogs = [
    ["Catálogo General - SQUARE D","Centros de carga, tableros e interruptores.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/qo327m100_1-5e8a80287badd881c617483073059913-480-0.webp","square-d.pdf"],
    ["Conductores y Cables - CONDUMEX","Cables de energía, baja y media tensión.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/cable_cu_desnudo_condumex-b14fef7ce3cee602bf17495201598210-480-0.webp","condumex.pdf"],
    ["Sistemas de Distribución - EATON","Tableros, centros de carga y distribución.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/1006745ch-13-terminales-e962a52e5c958f7ec017765392354517-480-0.webp","eaton.pdf"],
    ["Catálogo - ANCLO","Tubería, canalización, perfiles unicanal y soportería.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/gabinetes-anclo-e2aad3cc5e5f2d09a517626512619308-480-0.jpg","anclo.pdf"],
    ["Catálogo - CADWELD ERICO","Conexiones exotérmicas y sistema de tierras.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/varilla-amesa-dfb9a96d015da8d9ff17695322051379-480-0.webp","cadweld-erico.pdf"],
    ["Catálogo - CATUSA","Canalización y accesorios de instalación.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/conector-hub-anclo-bf9cca3fe15701b7d917852902510600-480-0.webp","catusa.pdf"],
    ["Catálogo - HUBBELL & BURNDY","Conectores, dispositivos de conexión y accesorios.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/bbb14210a-burndy-4f71102f42e8393e0a17368825021898-480-0.webp","hubbell-burndy.pdf"],
    ["Catálogo - TECNOLITE","Iluminación residencial, comercial e industrial.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/60ys390mvb-pt02-1ca3c67ceb19772a3317726716294825-480-0.webp","tecnolite.pdf"],
    ["Catálogo - RYMCO & POLIFLEX","Tubería y canalización flexible.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/contratuerca-con-x-3ba88b9d1d5dc24b0e17697803982868-480-0.webp","rymco-poliflex.pdf"],
    ["Catálogo General - ELECTRUM","Material básico: el catálogo esencial de material eléctrico.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/cable-thw-ls_thhw-ls-12-caja-100-m-d6cf78683356e549fa17126256446481-480-0.webp","electrum-material-basico.pdf"],
    ["Catálogo General - ELECTRUM","Sistemas y Protección: tableros, interruptores y protección.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/btn260-edc0b2224824ecd2e017418891364361-480-0.webp","electrum-sistemas-proteccion.pdf"],
    ["Catálogo - OTRAS MARCAS","Más marcas del catálogo Electrum CDMX.","https://dcdn-us.mitiendanube.com/stores/004/458/742/products/jlep-3w1-768x768-e778ed48cb3f9dc0d517729178507720-480-0.webp","otras-marcas.pdf"]
  ];
  document.getElementById("catGrid").innerHTML = catalogs.map(function(c){
    return '<div class="cat-card"><img src="'+c[2]+'" alt="Catálogo '+esc(c[0])+'" loading="lazy"><div class="cat-body"><h3>'+esc(c[0])+'</h3><p>'+esc(c[1])+'</p><button type="button" class="btn btn-primary" data-catalogo="Catalogos/'+c[3]+'">Descargar PDF</button></div></div>';
  }).join("");

  /* Descargar un catálogo: si el PDF ya está en Catalogos/ se descarga;
     si no, se avisa que se pida por WhatsApp (igual que las fichas). */
  function openCatalogo(url, name, btn){
    var label = btn ? btn.innerHTML : "";
    if(btn){ btn.disabled = true; btn.textContent = "Buscando…"; }
    fetch(url, {method:"HEAD"}).then(function(r){
      if(r && r.ok){
        var a = document.createElement("a");
        a.href = url;
        a.download = url.split("/").pop();
        a.rel = "noopener";
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else {
        showToast(name + " aún no está disponible para descarga. Pídelo por WhatsApp al 55 7204 1452.");
      }
    }).catch(function(){
      showToast("No se pudo abrir el catálogo. Pídelo por WhatsApp al 55 7204 1452.");
    }).finally(function(){
      if(btn){ btn.disabled = false; btn.innerHTML = label; }
    });
  }

  /* ---------- Navigation ---------- */
  var pages = ["home","cat","quienes","comprar","contacto","faq","catalogos","terminos","privacidad"];
  function showPage(id){
    pages.forEach(function(p){ document.getElementById("page-"+p).classList.toggle("on", p===id); });
    document.querySelectorAll(".menu a[data-nav]").forEach(function(a){ a.classList.toggle("active", a.getAttribute("data-nav")===id); });
    document.getElementById("mainMenu").classList.remove("open");
    document.getElementById("dropLi").classList.remove("open");
    if(id !== "cat"){
      try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch(e){}
    }
    window.scrollTo({top:0, behavior:"smooth"});
  }
  function showCategory(key, titleOverride, descOverride, listOverride){
    var info = catInfo[key] || {title: titleOverride || "Productos", desc: descOverride || ""};
    var list = listOverride || products.filter(function(p){ return p.cat===key; });
    document.getElementById("catTitle").textContent = titleOverride || info.title;
    document.getElementById("catCrumb").textContent = titleOverride || info.title;
    document.getElementById("catDesc").textContent = descOverride || info.desc;
    currentList = list;
    activeBrands = new Set();
    renderBrandFilter();
    applyCatFilter();
    document.querySelectorAll("#catList a").forEach(function(a){ a.classList.toggle("on", a.getAttribute("data-cat")===key); });
    var empty = document.getElementById("catEmpty");
    if(!list.length && catInfo[key]){
      empty.textContent = "Esta familia se cotiza sobre pedido. Escríbenos por WhatsApp al 55 7204 1452 o a cotizacion@electrumcdmx.es y te enviamos precio y disponibilidad hoy mismo.";
      empty.style.display = "block";
    } else if(!list.length){
      empty.style.display = "block";
    }
    if(key && catInfo[key]){
      var want = "#/categoria/" + key;
      if(window.location.hash !== want){
        try { history.replaceState(null, "", want); } catch(e){}
      }
    } else if(!key){
      try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch(e){}
    }
    showPage("cat");
  }
  /* Las categorías también tienen dirección propia (#/categoria/cables):
     si el clic no llegara al manejador, el navegador cambia el hash
     por sí solo y este escucha lo abre igual. */
  function routeFromHash(){
    var m = window.location.hash.match(/^#\/categoria\/([\w-]+)$/);
    if(m && catInfo[m[1]]){ showCategory(m[1]); return; }
    if(window.location.hash === "#/" || window.location.hash === ""){ showPage("home"); }
  }
  window.addEventListener("hashchange", routeFromHash);

  /* ---------- Ficha técnica (PDF en Catalogos/<id>.pdf) ---------- */
  var toastTimer = null;
  function showToast(msg){
    var t = document.getElementById("toast");
    if(!t) return;
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.classList.remove("on"); }, 4500);
  }
  function openFicha(url, btn){
    var label = btn ? btn.innerHTML : "";
    if(btn){ btn.disabled = true; btn.textContent = "Buscando…"; }
    fetch(url, {method:"HEAD"}).then(function(r){
      if(r && r.ok){
        var a = document.createElement("a");
        a.href = url;
        a.download = url.split("/").pop();
        a.rel = "noopener";
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else {
        showToast("La ficha técnica de este producto aún no está disponible. Pídela por WhatsApp al 55 7204 1452.");
      }
    }).catch(function(){
      showToast("No se pudo abrir la ficha técnica. Pídela por WhatsApp al 55 7204 1452.");
    }).finally(function(){
      if(btn){ btn.disabled = false; btn.innerHTML = label; }
    });
  }

  document.addEventListener("click", function(e){
    var catPdf = e.target.closest("[data-catalogo]");
    if(catPdf){ e.preventDefault(); openCatalogo(catPdf.getAttribute("data-catalogo"), catPdf.closest(".cat-card").querySelector("h3").textContent, catPdf); return; }
    var fic = e.target.closest("[data-ficha]");
    if(fic){ e.preventDefault(); openFicha(fic.getAttribute("data-ficha"), fic); return; }
    var nav = e.target.closest("[data-nav]");
    if(nav){ e.preventDefault(); closeDetail(); showPage(nav.getAttribute("data-nav")); return; }
    var cat = e.target.closest("[data-cat]");
    if(cat){ e.preventDefault(); closeDetail(); showCategory(cat.getAttribute("data-cat")); closeFilter(); return; }
    var bs = e.target.closest("[data-brand-search]");
    if(bs){ e.preventDefault(); if(!carSwiped) runSearch(bs.getAttribute("data-brand-search")); return; }
    var add = e.target.closest("[data-add]");
    if(add){ addToCart(add.getAttribute("data-add"), 1, add); return; }
    var det = e.target.closest("[data-detail]");
    if(det){ openDetail(det.getAttribute("data-detail")); }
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

  /* ---------- Category sidebar: categorías + filtro por marca ---------- */
  var currentList = [];
  var activeBrands = new Set();
  document.getElementById("catList").innerHTML = families.map(function(f){
    return '<li><a href="#/categoria/'+f.key+'" data-cat="'+f.key+'">'+esc(f.name)+'</a></li>';
  }).join("");
  document.getElementById("catAllBtn").addEventListener("click", function(){
    showCategory(null, "Todos los productos", products.length + " productos en el catálogo.", products);
    closeFilter();
  });
  function renderBrandFilter(){
    var box = document.getElementById("brandFilter");
    var counts = {};
    currentList.forEach(function(p){ var m = p.marca || "Electrum"; counts[m] = (counts[m]||0)+1; });
    var brands = Object.keys(counts).sort();
    box.innerHTML = brands.length ? brands.map(function(b){
      return '<label class="brand-check"><input type="checkbox" value="'+esc(b)+'"'+(activeBrands.has(b)?" checked":"")+'> '+esc(b)+' <span>('+counts[b]+')</span></label>';
    }).join("") : '<p class="filter-empty">Sin marcas en esta vista.</p>';
  }
  function applyCatFilter(){
    var list = currentList.filter(function(p){ return !activeBrands.size || activeBrands.has(p.marca||"Electrum"); });
    if(sortMode === "precio-asc") list.sort(function(a,b){ return a.price - b.price; });
    else if(sortMode === "precio-desc") list.sort(function(a,b){ return b.price - a.price; });
    else if(sortMode === "nombre") list.sort(function(a,b){ return a.nombre.localeCompare(b.nombre, "es"); });
    else list.sort(function(a,b){ return (b.destacado?1:0)-(a.destacado?1:0); });
    renderGrid(document.getElementById("gridCat"), list);
    var empty = document.getElementById("catEmpty");
    if(currentList.length && !list.length){
      empty.textContent = "No hay productos de esa marca en esta vista. Quita el filtro o revisa otra categoría.";
      empty.style.display = "block";
    } else if(list.length){
      empty.style.display = "none";
    }
  }
  document.getElementById("brandFilter").addEventListener("change", function(e){
    var cb = e.target.closest("input[type=checkbox]");
    if(!cb) return;
    if(cb.checked) activeBrands.add(cb.value); else activeBrands.delete(cb.value);
    applyCatFilter();
  });

  /* En móvil "Filtrar" despliega las categorías como un menú debajo del
     botón, igual que el selector de orden: no es un cajón lateral. */
  var sidebar = document.querySelector(".cat-sidebar");
  var backdrop = document.getElementById("catBackdrop");
  var sortMode = "vendidos";
  function openFilter(){
    var r = document.getElementById("catFilterBtn").getBoundingClientRect();
    sidebar.style.top = (r.bottom + window.scrollY + 8) + "px";
    sidebar.classList.add("open"); backdrop.classList.add("open");
  }
  function closeFilter(){ sidebar.classList.remove("open"); backdrop.classList.remove("open"); }
  document.getElementById("catFilterBtn").addEventListener("click", openFilter);
  document.getElementById("catCloseBtn").addEventListener("click", closeFilter);
  backdrop.addEventListener("click", closeFilter);
  document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeFilter(); });
  window.addEventListener("scroll", function(){ if(window.innerWidth <= 980) closeFilter(); }, { passive: true });
  document.getElementById("catSort").addEventListener("change", function(e){
    sortMode = e.target.value;
    applyCatFilter();
  });

  /* ---------- Search ---------- */
  function norm(t){ return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
  function runSearch(q){
    document.getElementById("searchInput").value = q;
    var nq = norm(q.trim());
    if(!nq) return;
    var words = nq.split(/\s+/);
    var hits = products.filter(function(p){ return words.every(function(w){ return p._search.indexOf(w) !== -1; }); });
    showCategory(null, "Resultados para: " + q.trim(),
      hits.length ? hits.length + " producto(s) encontrado(s) en el catálogo." : "", hits);
    if(!hits.length) document.getElementById("catEmpty").style.display = "block";
  }

  document.getElementById("searchForm").addEventListener("submit", function(e){
    e.preventDefault();
    runSearch(document.getElementById("searchInput").value);
  });

  /* ---------- Cart (in-memory) ---------- */
  var cart = {}; /* id -> qty */
  function cartCount(){ return Object.keys(cart).reduce(function(s,k){ return s+cart[k]; },0); }
  function cartTotal(){ return Object.keys(cart).reduce(function(s,k){ return s + productsById[k].price*cart[k]; },0); }
  function refreshCart(){
    var n = cartCount(), t = cartTotal();
    document.getElementById("cartCount").textContent = n;
    document.getElementById("cartBarText").textContent = n + (n===1?" producto · ":" productos · ") + "Total: " + money(t) + " MXN";
    document.getElementById("cartBar").classList.toggle("on", n>0);
    document.body.classList.toggle("cart-on", n>0);
    var box = document.getElementById("cartItems");
    if(!n){ box.innerHTML = '<p style="color:var(--muted);font-size:14px">Tu carrito está vacío. Abre un producto y agrégalo con el botón “Agregar al carrito”.</p>'; }
    else{
      box.innerHTML = Object.keys(cart).map(function(k){
        var p = productsById[k];
        return '<div class="cart-item"><div><b>'+esc(p.nombre)+'</b><br><span style="color:var(--muted)">'+cart[k]+' × '+money(p.price)+(p.unidad ? ' ('+esc(p.unidad)+')' : '')+'</span></div><div style="text-align:right"><div>'+money(p.price*cart[k])+'</div><button class="rm" data-rm="'+esc(k)+'">Quitar</button></div></div>';
      }).join("");
    }
    document.getElementById("cartTotal").textContent = money(t) + " MXN";
    var lines = Object.keys(cart).map(function(k){ return "• " + productsById[k].nombre + " x" + cart[k] + " — " + money(productsById[k].price*cart[k]); });
    document.getElementById("cartQuote").href = "https://wa.me/525572041452?text=" + encodeURIComponent("Hola, quiero cotizar estos productos de Electrum CDMX:\n" + lines.join("\n") + "\nTotal: " + money(t) + " MXN");
    document.getElementById("cartQuoteMail").href = "mailto:cotizacion@electrumcdmx.es?subject=" + encodeURIComponent("Cotización — Electrum CDMX") + "&body=" + encodeURIComponent("Hola, quiero cotizar estos productos de Electrum CDMX:\n" + lines.join("\n") + "\nTotal: " + money(t) + " MXN");
  }
  function addToCart(id, qty, btn){
    if(!productsById[id]) return;
    qty = Math.max(1, Number(qty) || 1);
    cart[id] = (cart[id]||0) + qty;
    refreshCart();
    if(btn){ var old = btn.innerHTML; btn.innerHTML = "✓ Agregado"; btn.classList.add("added"); setTimeout(function(){ btn.innerHTML = old; btn.classList.remove("added"); }, 1100); }
  }
  document.getElementById("cartItems").addEventListener("click", function(e){
    var rm = e.target.closest("[data-rm]");
    if(rm){ delete cart[rm.getAttribute("data-rm")]; refreshCart(); }
  });
  function openCart(){ refreshCart(); document.getElementById("cartModal").classList.add("on"); }
  document.getElementById("cartLink").addEventListener("click", function(e){ e.preventDefault(); openCart(); });
  document.getElementById("cartBarBtn").addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", function(){ openCheckout(); });
  document.getElementById("cartModal").addEventListener("click", function(e){ if(e.target===this) this.classList.remove("on"); });
  refreshCart();


  /* ---------- Checkout (PayPal + Mercado Pago) ---------- */
  var PAYPAL_ME = "https://paypal.me/electrum172";
  var MP_LINK = "https://link.mercadopago.com.mx/electrumcdmx";
  var SUPABASE_URL = ""; // Se llena con la URL del proyecto (https://....supabase.co) cuando Damian lo cree; vacía = el botón de Mercado Pago abre el link de monto abierto
  var PAYPAL_CLIENT_ID = "BAAo3Jvr2MNABJzP_aAUrGHL1ue-x6wDJF-2-9w2SreLOx_hdb-_AFW331WNyJcoX-0cuge9Mzs168wF3c"; // Client ID en vivo de PayPal (developer.paypal.com, cuenta Business de Electrum); vacío = PayPal abre el link paypal.me
  var ORIGIN_CP = ""; // CP de origen (bodega de Electrum), lo pone Damian
  var coShipping = { state: "none", cost: 0, label: "" }; // state: none|calc|ok|free|na
  var coPaypalUrl = "";
  var coPaypalOrderId = "";
  var paypalBtnRendered = false;
  var coOrder = null;
  function orderTotal(){ return cartTotal() + (coShipping.cost || 0); }
  function isCdmxCp(cp){ var n = Number(cp); return n >= 1000 && n <= 16999; }
  function renderCheckoutSummary(){
    var t = cartTotal();
    document.getElementById("coItems").innerHTML = Object.keys(cart).map(function(k){
      var p = productsById[k];
      return '<div class="co-item"><span>'+esc(p.nombre)+' × '+cart[k]+'</span><b>'+money(p.price*cart[k])+'</b></div>';
    }).join("");
    document.getElementById("coSubtotal").textContent = money(t);
    applyShipping();
  }
  function applyShipping(){
    var row = document.getElementById("coShipRow");
    if(coShipping.state === "none"){ row.hidden = true; }
    else {
      row.hidden = false;
      document.getElementById("coShipLabel").textContent = coShipping.label;
      document.getElementById("coShipCost").textContent = coShipping.state === "calc" ? "Calculando…" : coShipping.state === "na" ? "Por cotizar" : money(coShipping.cost);
    }
    document.getElementById("coTotal").textContent = money(orderTotal()) + " MXN";
    document.getElementById("coPayTotal").textContent = money(orderTotal()) + " MXN";
    document.getElementById("coMpTotal").textContent = money(orderTotal()) + " MXN";
    document.getElementById("coPayGoTotal").textContent = money(orderTotal()) + " MXN";
    refreshPayLinks();
  }
  function payMethod(){
    var sel = document.querySelector('input[name="payMethod"]:checked');
    return sel ? sel.value : "mercadopago";
  }
  function updateMpNote(){
    var note = document.getElementById("coMpNote");
    if(note) note.hidden = !!SUPABASE_URL || payMethod() === "paypal";
  }
  function refreshPayLinks(){
    if(!coOrder) return;
    coPaypalUrl = PAYPAL_ME + "/" + orderTotal().toFixed(2) + "/MXN";
    Array.prototype.forEach.call(document.querySelectorAll(".coPayPill"), function(el){ el.textContent = money(orderTotal()); });
    var goTotal = document.getElementById("coPayGoTotal");
    if(goTotal) goTotal.textContent = money(orderTotal()) + " MXN";
    updateMpNote();
    var lines = Object.keys(cart).map(function(k){ return "• " + productsById[k].nombre + " x" + cart[k] + " — " + money(productsById[k].price*cart[k]); });
    var text = "Hola, acabo de pagar mi pedido en Electrum CDMX:\n" + lines.join("\n") + "\nTotal: " + money(orderTotal()) + " MXN\nDestinatario: " + coOrder.name + "\nCorreo: " + coOrder.email + "\nTeléfono: " + coOrder.phone + "\nDirección: " + coOrder.addr + "\nPaquetería: " + coOrder.ship;
    if(coShipping.state === "ok") text += "\nEnvío (" + coOrder.ship + "): " + money(coShipping.cost) + " MXN";
    else if(coShipping.state === "free") text += "\nEnvío gratis en CDMX";
    else if(coShipping.state === "na") text += "\nEnvío: por cotizar";
    if(coPaypalOrderId) text += "\nReferencia PayPal: " + coPaypalOrderId;
    if(coOrder.bill) text += coOrder.billText;
    text += "\nTe mando mi comprobante.";
    document.getElementById("coWaConfirm").href = "https://wa.me/525572041452?text=" + encodeURIComponent(text);
  }
  function packageDims(){
    var w = 0, l = 0, wd = 0, h = 0, anyW = false, anyD = false;
    Object.keys(cart).forEach(function(k){
      var p = productsById[k], q = cart[k];
      if(p.peso){ w += p.peso * q; anyW = true; }
      if(p.alto && p.ancho && p.profundidad){ l = Math.max(l, p.profundidad); wd = Math.max(wd, p.ancho); h = Math.max(h, p.alto); anyD = true; }
    });
    return { weightKg: anyW ? +w.toFixed(2) : 5, lengthCm: anyD ? l : 40, widthCm: anyD ? wd : 30, heightCm: anyD ? h : 30 };
  }
  function quoteShipping(){
    if(!coOrder) return;
    var destCp = coVal("coCp");
    if(cartTotal() >= 4999.99 && isCdmxCp(destCp)){
      coShipping = { state: "free", cost: 0, label: "Envío gratis en CDMX" };
      applyShipping();
      return;
    }
    if(!SUPABASE_URL || !ORIGIN_CP){
      coShipping = { state: "na", cost: 0, label: "Envío (" + coOrder.ship + ")" };
      applyShipping();
      return;
    }
    var carrier = coOrder.ship === "Tres Guerras" ? "tresguerras" : coOrder.ship === "Paquetexpress" ? "paquetexpress" : "estafeta";
    coShipping = { state: "calc", cost: 0, label: "Envío (" + coOrder.ship + ")" };
    applyShipping();
    var dims = packageDims();
    fetch(SUPABASE_URL + "/functions/v1/quote-shipping", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ carrier: carrier, originCp: ORIGIN_CP, destCp: destCp, weightKg: dims.weightKg, lengthCm: dims.lengthCm, widthCm: dims.widthCm, heightCm: dims.heightCm, pieces: cartCount() })
    }).then(function(r){ return r.json(); }).then(function(d){
      if(d.cost) coShipping = { state: "ok", cost: Number(d.cost), label: "Envío (" + coOrder.ship + ")" };
      else coShipping = { state: "na", cost: 0, label: "Envío (" + coOrder.ship + ")" };
      applyShipping();
    }).catch(function(){
      coShipping = { state: "na", cost: 0, label: "Envío (" + coOrder.ship + ")" };
      applyShipping();
    });
  }
  function showCoStep(n){
    document.getElementById("coStepDatos").hidden = n !== 2;
    document.getElementById("coStepPago").hidden = n !== 3;
    document.getElementById("coStepDot2").classList.toggle("on", n === 2);
    document.getElementById("coStepDot2").classList.toggle("done", n === 3);
    document.getElementById("coStepDot3").classList.toggle("on", n === 3);
    document.getElementById("coError").hidden = true;
  }
  function closeCheckout(){ document.getElementById("checkoutModal").classList.remove("on"); document.body.style.overflow = ""; }
  function openCheckout(){
    if(!cartCount()) return;
    renderCheckoutSummary();
    showCoStep(2);
    document.getElementById("cartModal").classList.remove("on");
    document.getElementById("checkoutModal").classList.add("on");
    document.body.style.overflow = "hidden";
  }
  function coVal(id){ return document.getElementById(id).value.trim(); }
  function coShip(){ var s = document.querySelector('input[name="coShip"]:checked'); return s ? s.value : ""; }
  document.getElementById("coNoNum").addEventListener("change", function(){
    var ext = document.getElementById("coExt");
    ext.disabled = this.checked; if(this.checked) ext.value = "";
  });
  document.getElementById("coBill").addEventListener("change", function(){
    document.getElementById("coBillFields").hidden = !this.checked;
  });
  document.getElementById("coSameBill").addEventListener("change", function(){
    document.getElementById("coBillAddr").hidden = this.checked;
  });
  document.getElementById("coToPay").addEventListener("click", function(){
    var err = document.getElementById("coError");
    var msg = "";
    var phone = coVal("coPhone").replace(/[^0-9]/g, "");
    var bill = document.getElementById("coBill").checked;
    var sameBill = document.getElementById("coSameBill").checked;
    if(!coVal("coName")) msg = "Escribe tu nombre.";
    else if(!coVal("coLastName")) msg = "Escribe tus apellidos.";
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(coVal("coEmail"))) msg = "Escribe un correo válido.";
    else if(phone.length !== 10) msg = "Escribe tu teléfono (10 dígitos).";
    else if(!coVal("coStreet")) msg = "Escribe tu calle.";
    else if(!document.getElementById("coNoNum").checked && !coVal("coExt")) msg = "Escribe tu número exterior o marca Sin número.";
    else if(!/^\d{5}$/.test(coVal("coCp"))) msg = "Escribe tu código postal (5 dígitos).";
    else if(!coShip()) msg = "Elige la paquetería.";
    else if(bill && !/^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i.test(coVal("coRfc"))) msg = "Escribe un RFC válido.";
    else if(bill && !coVal("coRazon")) msg = "Escribe la razón social.";
    else if(bill && !sameBill && !coVal("coBillStreet")) msg = "Escribe la calle de facturación.";
    else if(bill && !sameBill && !coVal("coBillExt")) msg = "Escribe el número exterior de facturación.";
    else if(bill && !sameBill && !/^\d{5}$/.test(coVal("coBillCp"))) msg = "Escribe el código postal de facturación (5 dígitos).";
    if(msg){ err.textContent = msg; err.hidden = false; return; }
    var addr = coVal("coStreet") + " " + (document.getElementById("coNoNum").checked ? "s/n" : coVal("coExt"));
    if(coVal("coInt")) addr += ", int. " + coVal("coInt");
    addr += ", C.P. " + coVal("coCp");
    if(coVal("coRef")) addr += ". Ref: " + coVal("coRef");
    var billText = "";
    if(bill){
      billText = "\nFacturación: " + coVal("coRfc").toUpperCase() + " — " + coVal("coRazon") + " — " + document.getElementById("coRegimen").selectedOptions[0].text + " — " + document.getElementById("coUso").selectedOptions[0].text;
      if(!sameBill) billText += "\nDirección de facturación: " + coVal("coBillStreet") + " " + coVal("coBillExt") + ", C.P. " + coVal("coBillCp");
    }
    coOrder = { name: coVal("coName") + " " + coVal("coLastName"), email: coVal("coEmail"), phone: phone, addr: addr, ship: coShip(), bill: bill, billText: billText };
    updateMpNote();
    showCoStep(3);
    quoteShipping();
    loadPaypalSdk(function(){ updatePayButtons(); });
    updatePayButtons();
  });
  function mpCartItems(){
    var items = Object.keys(cart).map(function(k){
      var p = productsById[k];
      return { title: p.nombre, quantity: cart[k], unit_price: p.price };
    });
    if(coShipping.state === "ok" && coShipping.cost > 0) items.push({ title: "Envío — " + (coOrder ? coOrder.ship : ""), quantity: 1, unit_price: coShipping.cost });
    return items;
  }
  function openMp(btn){
    if(!SUPABASE_URL){ window.open(MP_LINK, "_blank"); return; } // sin configurar: abre el link de monto abierto
    var orig = btn ? btn.innerHTML : "";
    if(btn) btn.textContent = "Creando tu pago…";
    fetch(SUPABASE_URL + "/functions/v1/create-mp-preference", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: mpCartItems(), payer: { name: (document.getElementById("coName").value.trim() + " " + document.getElementById("coLastName").value.trim()).trim(), email: document.getElementById("coEmail").value.trim() } })
    }).then(function(r){ return r.json(); }).then(function(d){
      if(d.init_point) window.open(d.init_point, "_blank");
      else window.open(MP_LINK, "_blank");
    }).catch(function(){ window.open(MP_LINK, "_blank"); }).finally(function(){ if(btn) btn.innerHTML = orig; });
  }
  function loadPaypalSdk(cb){
    if(window.paypal){ cb(true); return; }
    if(!PAYPAL_CLIENT_ID){ cb(false); return; }
    var s = document.createElement("script");
    s.src = "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(PAYPAL_CLIENT_ID) + "&currency=MXN&intent=capture&locale=es_MX";
    s.onload = function(){ cb(true); };
    s.onerror = function(){ cb(false); };
    document.head.appendChild(s);
  }
  function renderPaypalBtn(){
    var box = document.getElementById("coPaypalBtn");
    if(!box || paypalBtnRendered || !window.paypal) return;
    if(!document.getElementById("checkoutModal").classList.contains("on")) return;
    paypalBtnRendered = true;
    window.paypal.Buttons({
      style: { layout: "vertical", color: "gold", shape: "rect", label: "paypal" },
      createOrder: function(data, actions){
        var items = mpCartItems();
        var total = items.reduce(function(s, it){ return s + Number(it.unit_price) * Number(it.quantity); }, 0);
        return actions.order.create({
          purchase_units: [{
            amount: {
              currency_code: "MXN",
              value: total.toFixed(2),
              breakdown: { item_total: { currency_code: "MXN", value: total.toFixed(2) } }
            },
            items: items.map(function(it){
              return { name: String(it.title).slice(0, 127), quantity: String(it.quantity), unit_amount: { currency_code: "MXN", value: Number(it.unit_price).toFixed(2) } };
            })
          }]
        });
      },
      onApprove: function(data, actions){
        return actions.order.capture().then(function(details){
          var pu = details.purchase_units && details.purchase_units[0];
          var cap = pu && pu.payments && pu.payments.captures && pu.payments.captures[0];
          if(!cap || cap.status !== "COMPLETED") throw new Error("No se pudo cobrar la orden");
          coPaypalOrderId = cap.id;
          document.getElementById("coPayList").hidden = true;
          document.getElementById("coPayGo").hidden = true;
          box.hidden = true;
          document.getElementById("coPayRef").textContent = d.captureId;
          document.getElementById("coPaySuccess").hidden = false;
          refreshPayLinks();
        });
      },
      onError: function(){ window.open(coPaypalUrl, "_blank"); }
    }).render("#coPaypalBtn");
  }
  function updatePayButtons(){
    var isPp = payMethod() === "paypal";
    var sdkReady = !!PAYPAL_CLIENT_ID && !!window.paypal;
    document.getElementById("coPayGo").hidden = isPp && sdkReady;
    document.getElementById("coPaypalBtn").hidden = !(isPp && sdkReady);
    if(isPp && sdkReady) renderPaypalBtn();
  }
  document.getElementById("coPayGo").addEventListener("click", function(){
    if(payMethod() === "paypal") window.open(coPaypalUrl, "_blank");
    else openMp(this); // Mercado Pago, Tarjeta, Efectivo y Mercado Crédito se pagan dentro de Mercado Pago
  });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="payMethod"]'), function(r){ r.addEventListener("change", function(){ updateMpNote(); updatePayButtons(); }); });
  document.getElementById("coBack").addEventListener("click", function(){ showCoStep(2); });
  document.getElementById("checkoutClose").addEventListener("click", closeCheckout);
  document.getElementById("checkoutModal").addEventListener("click", function(e){ if(e.target===this) closeCheckout(); });

  /* ---------- Contact form -> Formspree ---------- */
  document.getElementById("contactForm").addEventListener("submit", async function(e){
    e.preventDefault();
    var btn = this.querySelector('button[type="submit"]');
    var ok = document.getElementById("formOk");
    var err = document.getElementById("formError");
    ok.classList.remove("on"); err.style.display = "none";
    // El asunto refleja el tipo de solicitud elegido
    var tipo = this.querySelector('select[name="tipo"]').value;
    var nombre = this.querySelector('input[name="nombre"]').value;
    document.getElementById("formSubject").value = tipo + " — " + nombre;
    btn.disabled = true; btn.textContent = "ENVIANDO...";
    try {
      var res = await fetch("https://formspree.io/f/xkjbgjga", {
        method: "POST",
        body: new FormData(this),
        headers: { "Accept": "application/json" }
      });
      if (!res.ok) throw new Error("Formspree error");
      ok.classList.add("on");
      this.reset();
    } catch (ex) {
      err.style.display = "block";
    } finally {
      btn.disabled = false; btn.textContent = "ENVIAR";
    }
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

  /* ---------- Product detail (modal, como la página de producto de la tienda) ---------- */
  function openDetail(id){
    var p = productsById[id];
    if(!p) return;
    var fam = families.find(function(f){ return f.key===p.cat; });
    var img = p.imagen
      ? '<img src="'+esc(p.imagen)+'" alt="'+esc(p.nombre)+'" onerror="imgFallback(this,\''+esc(p.cat)+'\')">'
      : art(fallbackKind[p.cat] || "box");
    var thumb = p.imagen
      ? '<div class="m-thumbs"><img src="'+esc(p.imagen)+'" alt="" class="on"></div>'
      : '';
    var unit = p.unidad ? ' ('+esc(p.unidad)+')' : '';
    var box = document.getElementById("detailBox");
    box.innerHTML =
      '<button class="modal-close" id="detailClose" aria-label="Cerrar">✕</button>' +
      '<div class="m-crumb"><a href="#" data-nav="home">Inicio</a> &gt; <a href="#/categoria/'+esc(p.cat)+'" data-cat="'+esc(p.cat)+'">'+esc(catName(p.cat))+'</a> &gt; <b>'+esc(p.nombre)+'</b></div>' +
      '<div class="m-top">' +
        '<div class="m-gallery">' + thumb + '<div class="m-main">' + img + '</div></div>' +
        '<div class="m-info">' +
          '<h3>'+esc(p.nombre)+'</h3>' +
          '<div class="card-specs">SKU '+esc(p.sku||p.id)+' · '+esc(p.marca||"Electrum")+'</div>' +
          '<div class="price">'+money(p.price)+' <small>MXN</small></div>' +
          '<div class="m-iva">Precio con IVA'+(p.unidad ? ' · Precio '+esc(p.unidad) : '')+'</div>' +
          '<h4 class="m-spec-title">Especificaciones Técnicas</h4>' +
          '<table class="m-spec">' +
            '<tr><td>Marca</td><td>'+esc(p.marca||"Electrum")+'</td></tr>' +
            '<tr><td>SKU</td><td>'+esc(p.sku||p.id)+'</td></tr>' +
            '<tr><td>Categoría</td><td>'+esc(catName(p.cat))+'</td></tr>' +
            (p.tension ? '<tr><td>Tensión</td><td>'+esc(p.tension)+'</td></tr>' : '') +
            (p.unidad ? '<tr><td>Unidad</td><td>'+esc(p.unidad)+'</td></tr>' : '') +
          '</table>' +
          '<button type="button" class="btn btn-ficha" data-ficha="Catalogos/'+esc(p.id)+'.pdf">↓ Descargar Ficha Técnica (PDF)</button>' +
          '<div class="m-qtyrow"><span class="qty"><button id="qtyMinus" aria-label="Quitar uno">−</button><input id="qtyInput" value="1" readonly aria-label="Cantidad"><button id="qtyPlus" aria-label="Agregar uno">+</button></span>' +
          '<button class="m-add" id="mAddBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>Agregar al carrito</button></div>' +
          '<div class="m-stock">Cotiza por:</div>' +
          '<div class="m-quote">' +
            '<a class="btn btn-wa btn-icon" id="mWaBtn" href="#" target="_blank" rel="noopener" aria-label="Cotizar por WhatsApp" title="Cotizar por WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>' +
            '<a class="btn btn-mail btn-icon" id="mMailBtn" href="#" aria-label="Cotizar por correo" title="Cotizar por correo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></a>' +
          '</div>' +
          '<button class="m-more" id="mMoreBtn">Ver más detalles</button>' +
          '<p class="m-note">Tus datos cuidados durante toda la compra.</p>' +
          '<p class="m-note">Envíos 100% asegurados a toda la República Mexicana.</p>' +
          '<div class="m-details" id="mDetails" hidden>' +
            (fam ? '<p class="m-subs">'+esc(fam.subs)+'</p>' : '') +
            '<p class="m-desc">'+esc((catInfo[p.cat]||{}).desc||"")+'</p>' +
          '</div>' +
        '</div>' +
      '</div>';
    var qty = 1;
    var qtyInput = box.querySelector("#qtyInput");
    function quoteText(){
      return "Hola, me interesa cotizar este producto de Electrum CDMX:\n" + p.nombre + " — " + money(p.price) + " MXN" + unit + "\nSKU: " + p.id + "\nMarca: " + (p.marca||"Electrum") + "\nCantidad: " + qty;
    }
    function syncQuotes(){
      box.querySelector("#mWaBtn").href = "https://wa.me/525572041452?text=" + encodeURIComponent(quoteText());
      box.querySelector("#mMailBtn").href = "mailto:cotizacion@electrumcdmx.es?subject=" + encodeURIComponent("Cotización: " + p.nombre) + "&body=" + encodeURIComponent(quoteText());
    }
    box.querySelector("#qtyMinus").addEventListener("click", function(){ if(qty>1){ qty--; qtyInput.value = qty; syncQuotes(); } });
    box.querySelector("#qtyPlus").addEventListener("click", function(){ if(qty<99){ qty++; qtyInput.value = qty; syncQuotes(); } });
    box.querySelector("#mAddBtn").addEventListener("click", function(){ addToCart(p.id, qty, this); });
    box.querySelector("#mMoreBtn").addEventListener("click", function(){
      var d = box.querySelector("#mDetails");
      d.hidden = !d.hidden;
      this.textContent = d.hidden ? "Ver más detalles" : "Ver menos detalles";
    });
    syncQuotes();
    document.getElementById("detailModal").classList.add("on");
    document.body.style.overflow = "hidden";
  }
  function closeDetail(){
    document.getElementById("detailModal").classList.remove("on");
    document.body.style.overflow = "";
  }
  document.getElementById("detailModal").addEventListener("click", function(e){
    if(e.target===this || e.target.closest("#detailClose")) closeDetail();
  });
  document.addEventListener("keydown", function(e){
    if(e.key==="Escape"){ closeDetail(); document.getElementById("cartModal").classList.remove("on"); closeCheckout(); }
  });

  /* ---------- Load the catalog (incluido en js/catalog-data.js) ---------- */
  loadCatalog();
  routeFromHash();
})();
