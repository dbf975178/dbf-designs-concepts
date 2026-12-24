/* Prairie State Democratic Party concept: round 2 behavior (announcement bar, pop-up, countdown, pledge, lightbox, copy).
   Loaded after site.js and before assets/shared.js. Nothing here sends data anywhere. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var R2 = {
"en": {
"nav.updates": "Updates",
"f.presskit": "Press kit",
"f.integr": "Powered by integrations",
"f.integr.list": "ActBlue-style donations, Mobilize-style events, NGP VAN and Action Network forms, Mailchimp, MailerLite and Constant Contact email, Switchboard-style text opt-in.",
"nb.text": "Registration help desks open in all 24 counties on Saturday, Jan 30.",
"nb.link": "See events",
"nb.close": "Dismiss announcement",
"pop.h": "Get the weekly organizing email.",
"pop.p": "Local events and ways to help, once a week. Unsubscribe any time.",
"pop.no": "No thanks",
"nl.h": "Email updates",
"nl.p": "One short email a week with what is happening in your county.",
"nl.btn": "Subscribe",
"nl.ok": "You are subscribed.",
"nl.ok2": "Demo only: nothing was sent.",
"sms.h": "Text updates",
"sms.p": "Text JOIN to (555) 555-0171, or enter your number and we will text you.",
"sms.label": "Mobile number",
"sms.btn": "Text me",
"sms.tcpa": "By texting JOIN you agree to receive recurring campaign texts. Msg and data rates may apply. Reply STOP to end, HELP for help.",
"sms.ok": "Check your phone.",
"sms.ok2": "Demo only: no text was sent.",
"d.embed": "Secure contribution",
"d.embed2": "Demo: no real payment.",
"d.embedfoot": "Contributions to political parties are not tax deductible. Demo: no real payment is taken.",
"ev.feed": "Live events feed in the style of Mobilize. Example data.",
"ev.sub": "Subscribe to calendar",
"ev.gcal": "Add to Google Calendar",
"home.cd.unit": "days until Election Day",
"home.cd.h": "Is your registration current?",
"home.cd.note": "Example election date for this concept: Nov 2, 2027.",
"home.cd.cta": "Check your registration",
"home.vid.h": "How a county party works.",
"home.vid.p": "A walk through one monthly meeting, from sign-in to precinct assignments.",
"home.vid.btn": "Play video",
"home.vid.len": "1:48",
"vid.demo": "Demo: no video file is attached. A live site would play the finished film here.",
"vid.tr.h": "Transcript summary",
"vid.tr.p": "Sign-in and introductions, a treasurer report, volunteer shift sign-ups, and precinct captain assignments for the next canvass.",
"home.par.h": "Allies and caucuses.",
"home.par.p": "Groups that work alongside the party.",
"home.soc.h": "From our channels.",
"home.soc.all": "All updates",
"home.stay.h": "Stay in the loop.",
"pa.pea": "Prairie Educators Alliance",
"pa.hnc": "Heartland Nurses Council",
"pa.rbt": "Rivercrest Building Trades",
"pa.rcn": "Rural Cooperatives Network",
"pa.ypd": "Young Prairie Democrats",
"pa.wdc": "Women’s Democratic Caucus",
"pa.lpd": "Latino Prairie Democrats",
"pa.vpd": "Veterans for Prairie Democrats",
"up.title": "Updates",
"up.h1": "Updates.",
"up.lede": "News from the counties and our social channels.",
"up.news.h": "Latest news.",
"up.filter": "Filter news",
"up.f.all": "All",
"up.f.org": "Organizing",
"up.f.elec": "Election info",
"up.f.end": "Endorsements",
"up.f.stmt": "Statements",
"up.empty": "No news in this category.",
"up.note": "Example news for this concept.",
"up.n1t": "Ashgrove County seats a full committee",
"up.n1s": "Twenty-two members took their seats at Thursday’s meeting, the first full roster in years.",
"up.n2t": "Early voting sites posted for every county",
"up.n2s": "Hours and addresses for each county are now on the Vote page.",
"up.n3t": "Prairie Educators Alliance backs the ticket",
"up.n3s": "Members cited school funding and rural broadband in a 41 to 6 vote.",
"up.n4t": "Statement on the state budget outlook",
"up.n4s": "The chair called for county clinics and school budgets to come first.",
"up.n5t": "Campus chapter drive adds nine schools",
"up.n5s": "Student organizers held sign-up tables at community colleges across the River Valley.",
"up.n6t": "Rivercrest Building Trades backs the ticket",
"up.n6s": "The council voted to endorse after meeting each statewide candidate.",
"up.soc.h": "Follow the party.",
"up.soc.p": "Recent posts from each channel.",
"up.soc.tabs": "Social channels",
"up.follow": "Follow",
"up.prof": "Local news, events and ways to help from the Prairie State Democratic Party.",
"up.gal.h": "Posters and places.",
"up.gal.open": "Open image",
"up.g1": "Mosaic: prairie fields at sunset",
"up.g2": "Poster: Start local",
"up.g3": "Poster: Vote early",
"up.g4": "Mosaic: the state capitol",
"up.g5": "Poster: the 24 county tiles",
"up.g6": "Poster: Every county counts",
"lb.prev": "Previous image",
"lb.next": "Next image",
"pk.title": "Press kit",
"pk.h1": "Press kit.",
"pk.lede": "Logos, colors, type, bios and facts for reporters and partners.",
"pk.logo.h": "Logos.",
"pk.logo.p": "Use the files as they are. Leave clear space equal to one tile on every side.",
"pk.l1": "Primary logo",
"pk.l2": "Reversed logo",
"pk.l3": "Tile mark",
"pk.dl.svg": "SVG",
"pk.dl.png": "PNG",
"pk.svgnote": "SVG files use live text set in Barlow Condensed.",
"pk.col.h": "Colors.",
"pk.col.p": "One accent: Harvest Gold. Blues carry the map and the interface.",
"pk.c1": "Night Navy",
"pk.c2": "Prairie Blue",
"pk.c3": "Signal Blue",
"pk.c4": "Harvest Gold",
"pk.c5": "Paper",
"pk.copy": "Copy",
"pk.copied": "Copied",
"pk.type.h": "Type.",
"pk.type.disp": "Display: Barlow Condensed ExtraBold, uppercase",
"pk.type.body": "Text: Barlow Regular and SemiBold",
"pk.type.sample": "Find your county party, meet the candidates on your ballot, and join the team that turns out the vote.",
"pk.bio.h": "Leadership.",
"pk.b1r": "State Chair",
"pk.b1": "Lucinda Voss-Adeyemi has chaired the party since 2023. A former county clerk from Millrace County, she built the county committee program now running in all 24 counties.",
"pk.b2r": "Executive Director",
"pk.b2": "Torsten Reinholt-Nkemelu leads the party staff and the statewide field program. He previously ran voter registration for a regional teachers association.",
"pk.photo": "Headshot placeholder",
"pk.fact.h": "Fact sheet.",
"pk.f1": "Name",
"pk.f1v": "Prairie State Democratic Party",
"pk.f2": "Founded",
"pk.f2v": "1914",
"pk.f3": "County committees",
"pk.f3v": "24",
"pk.f4": "Headquarters",
"pk.f4v": "Hollis, Prairie State",
"pk.f5": "Website",
"pk.f6": "Organizing goal",
"pk.f6v": "1,200 precinct captains",
"pk.f.note": "Example figures for this concept.",
"pk.con.h": "Press contact.",
"pk.con.n": "Communications director",
"pk.con.e": "Email",
"pk.con.t": "Phone",
"pk.boil.h": "Boilerplate",
"pk.boil": "The Prairie State Democratic Party organizes in all 24 counties to register voters, recruit precinct captains and elect Democrats from the courthouse to the statehouse.",
"sp.h": "Join the team.",
"sp.p": "Tell us how you want to help. Your county chair follows up within a week.",
"sp.bar": "Supporter sign-up",
"sp.bar2": "NGP VAN style form. Demo: nothing is sent.",
"sp.int": "I am interested in",
"sp.i1": "Knocking doors",
"sp.i2": "Phone banking",
"sp.i3": "Hosting an event",
"sp.i4": "Registering voters",
"sp.i5": "Poll watching",
"sp.i6": "Student chapters",
"sp.ok": "You are on the team.",
"sp.ok2": "Demo only: nothing was sent. A county chair would follow up.",
"pl.h": "Pledge to vote.",
"pl.p": "Add your name. We will send a reminder with your polling place and early voting dates.",
"pl.bar": "Pledge",
"pl.bar2": "Action Network style petition. Example count.",
"pl.count": "neighbors have pledged",
"pl.goal": "Goal: 40,000",
"pl.remind": "Send me reminders",
"pl.btn": "Add my name",
"pl.ok": "Your name is on the pledge.",
"pl.ok2": "Demo only: nothing was sent. The count above went up by one.",
"faq.h": "Volunteer questions",
"faq.q1": "How much time do I need to give?",
"faq.a1": "Start with one shift. Most canvass and phone bank shifts run two to three hours.",
"faq.q2": "Do I need experience?",
"faq.a2": "No. Every shift starts with a short training and a team lead.",
"faq.q3": "Can I help if I am not registered?",
"faq.a3": "Yes. Phone banking and event support are open to everyone. A captain can help you register.",
"faq.q4": "Will I get a flood of messages?",
"faq.a4": "No. Choose the channels you want when you sign up and change them any time.",
"faq.q5": "Is there a path for students?",
"faq.a5": "Yes. Campus chapters have their own organizers and meeting schedule.",
"faq.q6": "Where do I go on the day?",
"faq.a6": "Your confirmation lists the address and who to ask for. County offices open 30 minutes early.",
"nb.region": "Announcement",
"pk.alt1": "Prairie State Democratic Party primary logo",
"pk.alt2": "Prairie State Democratic Party reversed logo",
"pk.alt3": "Prairie State Democratic Party tile mark",
"vid.alt": "Video poster"
},
"es": {
"nav.updates": "Novedades",
"f.presskit": "Kit de prensa",
"f.integr": "Funciona con integraciones",
"f.integr.list": "Donaciones estilo ActBlue, eventos estilo Mobilize, formularios de NGP VAN y Action Network, correo con Mailchimp, MailerLite y Constant Contact, suscripción por texto estilo Switchboard.",
"nb.text": "Las mesas de ayuda para registrarse abren en los 24 condados el sábado 30 de enero.",
"nb.link": "Ver eventos",
"nb.close": "Cerrar el aviso",
"pop.h": "Recibe el correo semanal de organización.",
"pop.p": "Eventos locales y formas de ayudar, una vez por semana. Puedes darte de baja cuando quieras.",
"pop.no": "No, gracias",
"nl.h": "Novedades por correo",
"nl.p": "Un correo breve por semana con lo que pasa en tu condado.",
"nl.btn": "Suscribirme",
"nl.ok": "Suscripción lista.",
"nl.ok2": "Solo es una demostración: no se envió nada.",
"sms.h": "Novedades por mensaje",
"sms.p": "Envía JOIN al (555) 555-0171, o escribe tu número y te enviaremos un mensaje.",
"sms.label": "Número de celular",
"sms.btn": "Envíame un mensaje",
"sms.tcpa": "Al enviar JOIN por texto aceptas recibir mensajes de texto recurrentes de la campaña. Pueden aplicarse tarifas de mensajes y datos. Responde STOP para cancelar, HELP para ayuda.",
"sms.ok": "Revisa tu teléfono.",
"sms.ok2": "Solo es una demostración: no se envió ningún mensaje.",
"d.embed": "Contribución segura",
"d.embed2": "Demostración: no hay pago real.",
"d.embedfoot": "Las contribuciones a partidos políticos no son deducibles de impuestos. Demostración: no se cobra ningún pago real.",
"ev.feed": "Calendario de eventos en vivo al estilo de Mobilize. Datos de ejemplo.",
"ev.sub": "Suscribirme al calendario",
"ev.gcal": "Añadir a Google Calendar",
"home.cd.unit": "días para el día de la elección",
"home.cd.h": "¿Está vigente tu registro?",
"home.cd.note": "Fecha de elecciones de ejemplo para este concepto: 2 de noviembre de 2027.",
"home.cd.cta": "Revisa tu registro",
"home.vid.h": "Cómo funciona un partido del condado.",
"home.vid.p": "Un recorrido por una reunión mensual, desde la lista de asistencia hasta la asignación de precintos.",
"home.vid.btn": "Reproducir video",
"home.vid.len": "1:48",
"vid.demo": "Demostración: no hay archivo de video. Un sitio real reproduciría aquí el video final.",
"vid.tr.h": "Resumen de la transcripción",
"vid.tr.p": "Lista de asistencia y presentaciones, informe de tesorería, turnos de voluntarios y asignación de capitanes de precinto para el próximo recorrido.",
"home.par.h": "Aliados y caucus.",
"home.par.p": "Grupos que trabajan junto al partido.",
"home.soc.h": "Desde nuestros canales.",
"home.soc.all": "Todas las novedades",
"home.stay.h": "Mantente al día.",
"pa.pea": "Alianza de Educadores de Prairie",
"pa.hnc": "Consejo de Enfermeras de Heartland",
"pa.rbt": "Oficios de la Construcción de Rivercrest",
"pa.rcn": "Red de Cooperativas Rurales",
"pa.ypd": "Jóvenes Demócratas de Prairie",
"pa.wdc": "Caucus Demócrata de Mujeres",
"pa.lpd": "Demócratas Latinos de Prairie",
"pa.vpd": "Veteranos por los Demócratas de Prairie",
"up.title": "Novedades",
"up.h1": "Novedades.",
"up.lede": "Noticias de los condados y de nuestras redes sociales.",
"up.news.h": "Últimas noticias.",
"up.filter": "Filtrar noticias",
"up.f.all": "Todo",
"up.f.org": "Organización",
"up.f.elec": "Información electoral",
"up.f.end": "Respaldos",
"up.f.stmt": "Declaraciones",
"up.empty": "No hay noticias en esta categoría.",
"up.note": "Noticias de ejemplo para este concepto.",
"up.n1t": "Ashgrove completa su comité de condado",
"up.n1s": "Veintidós miembros asumieron sus cargos en la reunión del jueves, la primera lista completa en años.",
"up.n2t": "Lugares de votación anticipada publicados en cada condado",
"up.n2s": "Los horarios y las direcciones de cada condado ya están en la página Vota.",
"up.n3t": "La Alianza de Educadores de Prairie respalda la candidatura",
"up.n3s": "Los miembros mencionaron el financiamiento escolar y la banda ancha rural en una votación de 41 a 6.",
"up.n4t": "Declaración sobre las perspectivas del presupuesto estatal",
"up.n4s": "La presidenta pidió que las clínicas de condado y los presupuestos escolares tengan prioridad.",
"up.n5t": "La campaña de capítulos universitarios suma nueve escuelas",
"up.n5s": "Organizadores estudiantiles pusieron mesas de inscripción en colegios comunitarios del Valle del Río.",
"up.n6t": "Oficios de la Construcción de Rivercrest respalda la candidatura",
"up.n6s": "El consejo votó a favor del respaldo tras reunirse con cada candidato estatal.",
"up.soc.h": "Sigue al partido.",
"up.soc.p": "Publicaciones recientes de cada canal.",
"up.soc.tabs": "Canales de redes sociales",
"up.follow": "Seguir",
"up.prof": "Noticias locales, eventos y formas de ayudar del Partido Demócrata de Prairie State.",
"up.gal.h": "Carteles y lugares.",
"up.gal.open": "Abrir imagen",
"up.g1": "Mosaico: campos de la pradera al atardecer",
"up.g2": "Cartel: Empieza en lo local",
"up.g3": "Cartel: Vota con anticipación",
"up.g4": "Mosaico: el capitolio estatal",
"up.g5": "Cartel: los 24 cuadros de los condados",
"up.g6": "Cartel: Cada condado cuenta",
"lb.prev": "Imagen anterior",
"lb.next": "Imagen siguiente",
"pk.title": "Kit de prensa",
"pk.h1": "Kit de prensa.",
"pk.lede": "Logotipos, colores, tipografía, biografías y datos para periodistas y aliados.",
"pk.logo.h": "Logotipos.",
"pk.logo.p": "Usa los archivos tal como están. Deja un espacio libre igual a un cuadro en cada lado.",
"pk.l1": "Logotipo principal",
"pk.l2": "Logotipo en negativo",
"pk.l3": "Marca de cuadros",
"pk.dl.svg": "SVG",
"pk.dl.png": "PNG",
"pk.svgnote": "Los archivos SVG usan texto en Barlow Condensed.",
"pk.col.h": "Colores.",
"pk.col.p": "Un solo acento: Dorado de Cosecha. Los azules llevan el mapa y la interfaz.",
"pk.c1": "Azul Noche",
"pk.c2": "Azul Prairie",
"pk.c3": "Azul Señal",
"pk.c4": "Dorado de Cosecha",
"pk.c5": "Papel",
"pk.copy": "Copiar",
"pk.copied": "Copiado",
"pk.type.h": "Tipografía.",
"pk.type.disp": "Titulares: Barlow Condensed ExtraBold, mayúsculas",
"pk.type.body": "Texto: Barlow Regular y SemiBold",
"pk.type.sample": "Encuentra tu partido del condado, conoce a los candidatos de tu boleta y únete al equipo que lleva a la gente a votar.",
"pk.bio.h": "Dirigencia.",
"pk.b1r": "Presidenta estatal",
"pk.b1": "Lucinda Voss-Adeyemi preside el partido desde 2023. Exsecretaria de condado en Millrace, creó el programa de comités de condado que hoy funciona en los 24 condados.",
"pk.b2r": "Director ejecutivo",
"pk.b2": "Torsten Reinholt-Nkemelu dirige al personal del partido y el programa de campo estatal. Antes dirigió el registro de votantes de una asociación regional de maestros.",
"pk.photo": "Espacio para fotografía",
"pk.fact.h": "Ficha de datos.",
"pk.f1": "Nombre",
"pk.f1v": "Partido Demócrata de Prairie State",
"pk.f2": "Fundado",
"pk.f2v": "1914",
"pk.f3": "Comités de condado",
"pk.f3v": "24",
"pk.f4": "Sede",
"pk.f4v": "Hollis, Prairie State",
"pk.f5": "Sitio web",
"pk.f6": "Meta de organización",
"pk.f6v": "1,200 capitanes de precinto",
"pk.f.note": "Cifras de ejemplo para este concepto.",
"pk.con.h": "Contacto de prensa.",
"pk.con.n": "Directora de comunicaciones",
"pk.con.e": "Correo electrónico",
"pk.con.t": "Teléfono",
"pk.boil.h": "Texto institucional",
"pk.boil": "El Partido Demócrata de Prairie State se organiza en los 24 condados para registrar votantes, reclutar capitanes de precinto y elegir demócratas desde el gobierno del condado hasta el capitolio.",
"sp.h": "Únete al equipo.",
"sp.p": "Cuéntanos cómo quieres ayudar. Tu presidente de condado te contactará en una semana.",
"sp.bar": "Registro de simpatizantes",
"sp.bar2": "Formulario estilo NGP VAN. Demostración: no se envía nada.",
"sp.int": "Me interesa",
"sp.i1": "Tocar puertas",
"sp.i2": "Llamadas telefónicas",
"sp.i3": "Organizar un evento",
"sp.i4": "Registrar votantes",
"sp.i5": "Observación electoral",
"sp.i6": "Capítulos estudiantiles",
"sp.ok": "Ya eres parte del equipo.",
"sp.ok2": "Solo demostración: no se envió nada. Un presidente de condado te contactaría.",
"pl.h": "Comprométete a votar.",
"pl.p": "Agrega tu nombre. Te enviaremos un recordatorio con tu lugar de votación y las fechas de votación anticipada.",
"pl.bar": "Compromiso",
"pl.bar2": "Petición estilo Action Network. Conteo de ejemplo.",
"pl.count": "vecinos se han comprometido",
"pl.goal": "Meta: 40,000",
"pl.remind": "Quiero recibir recordatorios",
"pl.btn": "Agregar mi nombre",
"pl.ok": "Tu compromiso quedó registrado.",
"pl.ok2": "Solo demostración: no se envió nada. El conteo de arriba subió en uno.",
"faq.h": "Preguntas sobre el voluntariado",
"faq.q1": "¿Cuánto tiempo tengo que dedicar?",
"faq.a1": "Empieza con un turno. La mayoría de los turnos de recorrido y de llamadas dura de dos a tres horas.",
"faq.q2": "¿Necesito experiencia?",
"faq.a2": "No. Cada turno empieza con una capacitación breve y un líder de equipo.",
"faq.q3": "¿Puedo ayudar si no estoy registrado?",
"faq.a3": "Sí. Las llamadas y el apoyo en eventos están abiertos a todos. Un capitán puede ayudarte a registrarte.",
"faq.q4": "¿Recibiré demasiados mensajes?",
"faq.a4": "No. Elige los canales que quieres al inscribirte y cámbialos cuando quieras.",
"faq.q5": "¿Hay opciones para estudiantes?",
"faq.a5": "Sí. Los capítulos universitarios tienen sus propios organizadores y calendario de reuniones.",
"faq.q6": "¿Adónde voy ese día?",
"faq.a6": "Tu confirmación indica la dirección y a quién preguntar. Las oficinas de condado abren 30 minutos antes.",
"nb.region": "Aviso",
"pk.alt1": "Logotipo principal del Partido Demócrata de Prairie State",
"pk.alt2": "Logotipo en negativo del Partido Demócrata de Prairie State",
"pk.alt3": "Marca de cuadros del Partido Demócrata de Prairie State",
"vid.alt": "Póster del video"
}
};
  window.I18N = window.I18N || { en: {}, es: {} };
  ["en", "es"].forEach(function (l) {
    window.I18N[l] = window.I18N[l] || {};
    Object.keys(R2[l]).forEach(function (k) { window.I18N[l][k] = R2[l][k]; });
  });
  function lang() { return root.getAttribute("lang") === "es" ? "es" : "en"; }
  function t(k) {
    var d = window.I18N;
    if (d[lang()] && d[lang()][k] != null) return d[lang()][k];
    return d.en && d.en[k] != null ? d.en[k] : k;
  }

  /* Announcement bar: dismissal is remembered */
  function initNotice() {
    var nb = $("[data-notice]"); if (!nb) return;
    var x = $("[data-notice-close]", nb); if (!x) return;
    x.addEventListener("click", function () {
      store.set("psdp:notice:v1", "1");
      root.classList.add("notice-off");
      var m = $("#main"); if (m) { m.setAttribute("tabindex", "-1"); m.focus({ preventScroll: true }); }
    });
  }

  /* Pledge counter */
  function initPledge() {
    var pl = $("[data-pledge]"); if (!pl) return;
    var num = $("[data-pledge-n]", pl), bar = $("[data-pledge-bar]", pl), box = $(".pl-count", pl);
    var n = parseInt(num.getAttribute("data-base"), 10), goal = parseInt(pl.getAttribute("data-goal"), 10);
    function paint() {
      num.textContent = n.toLocaleString("en-US");
      bar.style.setProperty("--w", Math.min(100, n / goal * 100).toFixed(1) + "%");
    }
    paint();
    pl.addEventListener("psform:success", function () {
      n += 1; paint();
      if (box) { box.classList.remove("pulse"); void box.offsetWidth; box.classList.add("pulse"); }
    });
  }

  /* Lightbox */
  function initLightbox() {
    var lb = $("#lightbox"); if (!lb) return;
    var items = $$("[data-lightbox]"), slot = $("[data-lb-slot]", lb), cap = $("[data-lb-cap]", lb), idx = 0;
    function paint(i) {
      idx = (i + items.length) % items.length;
      var b = items[idx], art = $("[data-lb-art]", b).cloneNode(true);
      art.removeAttribute("data-lb-art");
      slot.innerHTML = ""; slot.appendChild(art);
      var key = b.getAttribute("data-cap");
      cap.setAttribute("data-i18n", key); cap.textContent = t(key);
      if (art.tagName === "IMG") art.alt = t(key);
    }
    items.forEach(function (b, i) {
      b.addEventListener("click", function () {
        paint(i);
        if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
      });
    });
    $("[data-lb-prev]", lb).addEventListener("click", function () { paint(idx - 1); });
    $("[data-lb-next]", lb).addEventListener("click", function () { paint(idx + 1); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") paint(idx - 1);
      if (e.key === "ArrowRight") paint(idx + 1);
    });
  }

  /* Calendar subscribe link: webcal when served over http(s), plain file link otherwise */
  function initWebcal() {
    $$("[data-webcal]").forEach(function (a) {
      if (!/^https?:$/.test(location.protocol)) return;
      try { var u = new URL(a.getAttribute("href"), location.href); a.href = "webcal://" + u.host + u.pathname; a.removeAttribute("download"); } catch (e) {}
    });
  }

  /* Copy buttons (captured first so the label stays in the visitor's language) */
  function initCopy() {
    doc.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-copy]") : null; if (!b) return;
      e.stopPropagation();
      var ck = b.getAttribute("data-copy-key"), text = ck ? t(ck) : b.getAttribute("data-copy"), key = b.getAttribute("data-i18n") || "pk.copy";
      var done = function () { b.textContent = t("pk.copied"); setTimeout(function () { b.textContent = t(key); }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done); else done();
    }, true);
  }

  initNotice(); initPledge(); initLightbox(); initWebcal(); initCopy();
})();
/* Footer social link labels. */
(function(){var d=window.I18N=window.I18N||{en:{},es:{}};Object.assign(d.en,{"soc.facebook": "Prairie State Democratic Party on Facebook", "soc.instagram": "Prairie State Democratic Party on Instagram", "soc.youtube": "Prairie State Democratic Party on YouTube"});Object.assign(d.es,{"soc.facebook": "Partido Demócrata de Prairie State en Facebook", "soc.instagram": "Partido Demócrata de Prairie State en Instagram", "soc.youtube": "Partido Demócrata de Prairie State en YouTube"});})();
/* Spanish for text that was English only. */
(function(){var d=window.I18N=window.I18N||{en:{},es:{}};Object.assign(d.en,{"f.7f612b": "Sat, Jan 30, 10:00 am to 12:30 pm", "f.ea943d": "Ashgrove County HQ, 118 Mill Street", "f.81f44f": "Tue, Feb 2, 6:30 pm to 8:00 pm", "f.12e12b": "Millrace County HQ, 391 Water Street", "f.d4619f": "Sat, Feb 6, 1:00 pm to 3:00 pm", "f.9905d2": "Tue, Feb 9, 7:00 pm to 8:30 pm", "f.9003aa": "Online, link sent after RSVP", "f.9cf47c": "Sat, Feb 20, 9:00 am to 4:00 pm", "f.efd31b": "Sat, Mar 13, 10:00 am to 1:00 pm", "f.555afe": "Thu, Mar 18, 6:00 pm to 7:30 pm", "f.3de378": "Sat, Mar 27, 11:00 am to 1:00 pm", "f.73dec0": "Sat, Apr 3, 10:00 am to 2:00 pm", "f.d1e73b": "Zenith County HQ, 312 Summit Road", "f.b2d8ae": "Sat, Apr 10, 5:30 pm to 9:00 pm", "f.420edc": "Sat, Apr 24, 9:30 am to 3:00 pm", "f.374ac9": "Sat, May 8, 10:00 am to 1:00 pm", "f.d069ee": "Yarrow County HQ, 8 Orchard Street", "f.bb6ccc": "A former county prosecutor and rural hospital board chair who grew up on a dairy farm in Garnet County.", "f.2b7ffa": "Keep rural hospitals and clinics open", "f.99ff6b": "Fund road and bridge repair in every county", "f.e31950": "Lower the cost of child care for working families", "f.fe55f8": "Expand apprenticeships and trade programs", "f.a9bc0d": "Make community college tuition predictable", "f.6ddef2": "A consumer protection lawyer who spent two decades recovering money for seniors and small businesses.", "f.68df8c": "Go after scams that target seniors", "f.87c4f9": "Enforce fair-lending and housing laws", "f.fb6862": "Fund local prosecutors' offices", "f.642ffd": "A county clerk for twelve years who modernized records and shortened lines at the counter.", "f.c57c19": "Keep voter registration simple and secure", "f.12df9c": "Publish election results faster", "f.f87c39": "Cut wait times at licensing offices", "f.67536f": "A credit union executive and former school board treasurer with a record of balanced budgets.", "f.e17d5f": "Open every dollar of state spending to review", "f.bcb19e": "Help families start college savings accounts", "f.e75104": "Invest public funds close to home", "f.6e5938": "A nurse practitioner and union steward who ran a rural health network across six counties.", "f.72e1b4": "Lower prescription and insurance costs", "f.a2468b": "Protect Social Security and Medicare", "f.ddd9f5": "Bring broadband to every farm and town", "f.21d3f4": "A circuit court judge for fifteen years, known for plain-spoken opinions and a drug court that cut repeat cases.", "f.12c702": "Decide cases on the law and the facts", "f.734019": "Keep courts open and affordable", "f.ddd88c": "Expand treatment courts", "f.627e5a": "A former public defender and appellate judge who teaches evidence at the state law school.", "f.1de5f4": "Guarantee a fair hearing for every party", "f.95abd2": "Make court forms plain and bilingual", "f.985e85": "Protect the independence of the bench", "f.0fb0bc": "A forensic accountant who exposed a county payroll fraud and recovered the funds.", "f.63c708": "Audit agencies on a public schedule", "f.deadf9": "Publish findings in plain language", "f.6f10ba": "Protect taxpayers from waste and fraud", "f.1db20c": "A classroom teacher and principal who turned around two rural middle schools.", "f.7fff67": "Fund small rural schools fairly", "f.e985f4": "Recruit and keep teachers", "f.681b7f": "Teach early reading with methods that work", "f.64247e": "Your county party meets this month. Find the date and bring a neighbor.", "f.4f268e": "It takes one minute on the Vote page.", "f.8a0534": "Every county committee is now meeting. Find yours on the map.", "f.694527": "Sat Jan 30", "f.adb8ee": "Canvass kickoff in Ashgrove County. Coffee at 9:30.", "f.c1906a": "Find your county", "f.d6099e": "Tap a tile to get your chair, meeting time and address.", "f.562fe1": "Phone bank night", "f.3e5baf": "Tuesday at 6:30 pm. Scripts and snacks provided.", "f.69b202": "Thank you to everyone who knocked doors in Millrace County on Saturday. The next canvass is January 30.", "f.d05373": "Saturday, Feb 6, 1:00 pm at Juniper Public Library.", "f.ce604d": "Know your dates", "f.c4ddd4": "Registration, early voting and mail ballot deadlines are on one page.", "f.62e540": "County chairs: the winter committee meeting agenda is posted. Please bring your delegate lists.", "f.254b1f": "Your county party meets monthly. Find the date, the room and your chair on the map.", "f.801fa4": "Phone bank Tuesday at 6:30 pm. Scripts, snacks and a team lead provided.", "f.0a14bf": "New on the site: early voting hours for every county, in English and Spanish.", "f.41d7f8": "Thank you to the 31 precinct captains who finished training this week.", "f.b01bef": "Every county committee in the state is now meeting. We built a map so you can find yours.", "f.800edf": "Spanish language pages are live across the whole site. Switch with the ES button.", "f.dbf80a": "Canvass kickoff in Ashgrove County on Saturday, Jan 30. Coffee at 9:30, doors at 10:00.", "f.7fc352": "Campus chapters added nine schools this month. Student organizers, this is for you.", "f.e6a5fe": "Precinct captain training, part one", "f.4e4173": "Town hall on rural health care, full recording", "f.eff22b": "Register to vote in three steps", "f.981fcf": "Three ways to help this weekend", "f.d1d6f7": "Find your county in ten seconds", "f.b0eff7": "What happens at a precinct meeting", "f.776442": "Early voting, explained", "f.b55fae": "Meet the staff phone bank", "f.6e44ca": "Vote early", "f.7a8e43": "Every county counts"});Object.assign(d.es,{"f.7f612b": "sáb 30 de ene, 10:00 a. m. a 12:30 p. m.", "f.ea943d": "Sede del condado de Ashgrove, 118 Mill Street", "f.81f44f": "mar 2 de feb, 6:30 p. m. a 8:00 p. m.", "f.12e12b": "Sede del condado de Millrace, 391 Water Street", "f.d4619f": "sáb 6 de feb, 1:00 p. m. a 3:00 p. m.", "f.9905d2": "mar 9 de feb, 7:00 p. m. a 8:30 p. m.", "f.9003aa": "En línea, el enlace llega al confirmar", "f.9cf47c": "sáb 20 de feb, 9:00 a. m. a 4:00 p. m.", "f.efd31b": "sáb 13 de mar, 10:00 a. m. a 1:00 p. m.", "f.555afe": "jue 18 de mar, 6:00 p. m. a 7:30 p. m.", "f.3de378": "sáb 27 de mar, 11:00 a. m. a 1:00 p. m.", "f.73dec0": "sáb 3 de abr, 10:00 a. m. a 2:00 p. m.", "f.d1e73b": "Sede del condado de Zenith, 312 Summit Road", "f.b2d8ae": "sáb 10 de abr, 5:30 p. m. a 9:00 p. m.", "f.420edc": "sáb 24 de abr, 9:30 a. m. a 3:00 p. m.", "f.374ac9": "sáb 8 de may, 10:00 a. m. a 1:00 p. m.", "f.d069ee": "Sede del condado de Yarrow, 8 Orchard Street", "f.bb6ccc": "Exfiscal de condado y presidenta de la junta de un hospital rural, creció en una granja lechera del condado de Garnet.", "f.2b7ffa": "Mantener abiertos los hospitales y clínicas rurales", "f.99ff6b": "Financiar la reparación de caminos y puentes en cada condado", "f.e31950": "Bajar el costo del cuidado infantil para las familias trabajadoras", "f.fe55f8": "Ampliar los programas de aprendices y de oficios", "f.a9bc0d": "Hacer predecible la matrícula de los colegios comunitarios", "f.6ddef2": "Abogada de protección al consumidor, pasó dos décadas recuperando dinero para personas mayores y pequeños negocios.", "f.68df8c": "Perseguir las estafas contra personas mayores", "f.87c4f9": "Hacer cumplir las leyes de préstamos justos y de vivienda", "f.fb6862": "Dar fondos a las fiscalías locales", "f.642ffd": "Secretario de condado durante doce años, modernizó los archivos y acortó las filas en ventanilla.", "f.c57c19": "Mantener el registro de votantes sencillo y seguro", "f.12df9c": "Publicar más rápido los resultados electorales", "f.f87c39": "Reducir las esperas en las oficinas de licencias", "f.67536f": "Ejecutiva de una cooperativa de crédito y extesorera de una junta escolar, con un historial de presupuestos equilibrados.", "f.e17d5f": "Abrir a revisión pública cada dólar del gasto estatal", "f.bcb19e": "Ayudar a las familias a abrir cuentas de ahorro para la universidad", "f.e75104": "Invertir los fondos públicos dentro del estado", "f.6e5938": "Enfermera especializada y delegada sindical, dirigió una red de salud rural en seis condados.", "f.72e1b4": "Bajar el costo de las medicinas y los seguros", "f.a2468b": "Proteger el Seguro Social y Medicare", "f.ddd9f5": "Llevar banda ancha a cada granja y cada pueblo", "f.21d3f4": "Juez de circuito durante quince años, conocido por sus fallos en lenguaje claro y por un tribunal de drogas que redujo la reincidencia.", "f.12c702": "Resolver los casos según la ley y los hechos", "f.734019": "Mantener los tribunales abiertos y accesibles", "f.ddd88c": "Ampliar los tribunales de tratamiento", "f.627e5a": "Exdefensora pública y jueza de apelaciones, enseña derecho probatorio en la facultad de derecho del estado.", "f.1de5f4": "Garantizar una audiencia justa para cada parte", "f.95abd2": "Hacer los formularios judiciales claros y bilingües", "f.985e85": "Proteger la independencia judicial", "f.0fb0bc": "Contador forense, destapó un fraude en la nómina de un condado y recuperó los fondos.", "f.63c708": "Auditar las agencias con un calendario público", "f.deadf9": "Publicar los resultados en lenguaje claro", "f.6f10ba": "Proteger a los contribuyentes del despilfarro y el fraude", "f.1db20c": "Maestra y directora, sacó adelante dos escuelas secundarias rurales.", "f.7fff67": "Financiar de forma justa las escuelas rurales pequeñas", "f.e985f4": "Reclutar y retener maestros", "f.681b7f": "Enseñar a leer en los primeros grados con métodos que funcionan", "f.64247e": "Tu partido del condado se reúne este mes. Busca la fecha y trae a un vecino.", "f.4f268e": "Toma un minuto en la página Vota.", "f.8a0534": "Todos los comités de condado ya se reúnen. Busca el tuyo en el mapa.", "f.694527": "Sáb 30 de ene", "f.adb8ee": "Arranque del recorrido en el condado de Ashgrove. Café a las 9:30.", "f.c1906a": "Busca tu condado", "f.d6099e": "Toca un cuadro para ver la presidencia, la hora de reunión y la dirección.", "f.562fe1": "Noche de llamadas", "f.3e5baf": "Martes a las 6:30 p. m. Ponemos los guiones y la merienda.", "f.69b202": "Gracias a quienes tocaron puertas el sábado en el condado de Millrace. El próximo recorrido es el 30 de enero.", "f.d05373": "Sábado 6 de febrero, 1:00 p. m., en Juniper Public Library.", "f.ce604d": "Conoce las fechas", "f.c4ddd4": "Las fechas límite de registro, votación anticipada y boleta por correo están en una sola página.", "f.62e540": "Presidentes de condado: ya está publicada la agenda de la reunión de invierno del comité. Traigan sus listas de delegados.", "f.254b1f": "Tu partido del condado se reúne cada mes. Busca la fecha, el lugar y la presidencia en el mapa.", "f.801fa4": "Llamadas el martes a las 6:30 p. m. Ponemos guiones, merienda y un líder de equipo.", "f.0a14bf": "Nuevo en el sitio: horarios de votación anticipada de cada condado, en inglés y español.", "f.41d7f8": "Gracias a los 31 capitanes de precinto que terminaron su capacitación esta semana.", "f.b01bef": "Todos los comités de condado del estado ya se reúnen. Hicimos un mapa para que encuentres el tuyo.", "f.800edf": "Todo el sitio ya está en español. Cambia de idioma con el botón ES.", "f.dbf80a": "Arranque del recorrido en el condado de Ashgrove el sábado 30 de enero. Café a las 9:30, puertas a las 10:00.", "f.7fc352": "Los capítulos universitarios sumaron nueve escuelas este mes. Organizadores estudiantiles, esto es para ustedes.", "f.e6a5fe": "Capacitación para capitanes de precinto, primera parte", "f.4e4173": "Asamblea sobre salud rural, grabación completa", "f.eff22b": "Regístrate para votar en tres pasos", "f.981fcf": "Tres formas de ayudar este fin de semana", "f.d1d6f7": "Encuentra tu condado en diez segundos", "f.b0eff7": "Qué pasa en una reunión de precinto", "f.776442": "La votación anticipada, explicada", "f.b55fae": "Conoce al equipo de llamadas", "f.6e44ca": "Vota temprano", "f.7a8e43": "Cada condado cuenta"});})();
/* Spanish for text that was English only. */
(function(){var d=window.I18N=window.I18N||{en:{},es:{}};Object.assign(d.en,{"g.68bf51": "Start local.", "g.31e04c": "Register to vote", "g.fa1971": "Town hall on rural health care", "g.03f157": "Registration help desks open in all 24 counties on Saturday, Jan 30. Bring a neighbor.", "g.e189b9": "How a county party works"});Object.assign(d.es,{"g.68bf51": "Empieza en lo local.", "g.31e04c": "Regístrate para votar", "g.fa1971": "Asamblea sobre salud rural", "g.03f157": "Mesas de ayuda para registrarse en los 24 condados el sábado 30 de enero. Trae a un vecino.", "g.e189b9": "Cómo funciona un partido del condado"});})();
/* Spanish for text that was English only. */
(function(){var d=window.I18N=window.I18N||{en:{},es:{}};Object.assign(d.en,{"h.05e629": "A community college dean and Army Reserve veteran who built the state's largest apprenticeship partnership.", "h.fd9064": "Protect veterans' access to local care"});Object.assign(d.es,{"h.05e629": "Decano de un colegio comunitario y veterano de la Reserva del Ejército, creó la mayor alianza de programas de aprendices del estado.", "h.fd9064": "Proteger el acceso de los veteranos a la atención médica local"});})();
/* Calendar menu */
(function(){var d=window.I18N;Object.assign(d.en,{"cal.ics":"Apple or Outlook (.ics)","cal.g":"Google Calendar"});Object.assign(d.es,{"cal.ics":"Apple u Outlook (.ics)","cal.g":"Google Calendar"});})();

/* Countdown: singular labels and ended states. */
(function(){var d=window.I18N=window.I18N||{en:{},es:{}};Object.assign(d.en,{"home.cd.unit.one": "day until Election Day", "cd.day": "Election Day is here.", "cd.after": "Thank you for voting."});Object.assign(d.es,{"home.cd.unit.one": "día para el Día de las Elecciones", "cd.day": "Llegó el Día de las Elecciones.", "cd.after": "Gracias por votar."});})();
/* Page titles, descriptions, image and control labels. */
(function(){var d=window.I18N=window.I18N||{en:{},es:{}};Object.assign(d.en,{"meta.t..": "Prairie State Democratic Party (concept)", "meta.d..": "Find your county party, meet the statewide ticket, and use voter tools from the Prairie State Democratic Party. Fictional concept.", "meta.t.accessibility": "Accessibility | Prairie State Democratic Party", "meta.d.accessibility": "Accessibility statement for the Prairie State Democratic Party concept site.", "meta.t.counties": "Counties | Prairie State Democratic Party", "meta.d.counties": "Explore the Prairie State county tile map and find your county chair, meeting night and headquarters. Fictional concept.", "meta.t.donate": "Donate | Prairie State Democratic Party", "meta.d.donate": "Demo donation flow with one-time and monthly Sustainer options. No real payment is taken.", "meta.t.events": "Events | Prairie State Democratic Party", "meta.d.events": "Statewide Prairie State Democratic Party events with filters, RSVP and add-to-calendar. Example events.", "meta.t.get-involved": "Get involved | Prairie State Democratic Party", "meta.d.get-involved": "Volunteer for a shift, host a gathering, or join the college and Young Democrats caucus. Demo sign-ups.", "meta.t.press-kit": "Press kit | Prairie State Democratic Party", "meta.d.press-kit": "Logos, colors, type, bios, fact sheet and press contact for the fictional Prairie State Democratic Party.", "meta.t.press": "Press | Prairie State Democratic Party", "meta.d.press": "Press releases and media contact for the fictional Prairie State Democratic Party.", "meta.t.privacy": "Privacy | Prairie State Democratic Party", "meta.d.privacy": "Privacy notice for the Prairie State Democratic Party concept site.", "meta.t.ticket": "Statewide ticket | Prairie State Democratic Party", "meta.d.ticket": "Meet the fictional statewide ticket of the Prairie State Democratic Party and filter candidates by office.", "meta.t.updates": "Updates | Prairie State Democratic Party", "meta.d.updates": "News from the counties and social channels of the fictional Prairie State Democratic Party.", "meta.t.vote": "Vote | Prairie State Democratic Party", "meta.d.vote": "Guided demo tools to register to vote, check status, find a polling place and request a mail ballot. Example deadlines.", "a11y2.25": "Tile mosaic illustration of two volunteers with a clipboard and a leaflet talking with a neighbor at a front door.", "a11y2.26": "Marisol Hargrove, Governor", "a11y2.27": "Calvin Ibekwe-Marsh, Lieutenant Governor", "a11y2.28": "Priscilla Vandenberg, Attorney General", "a11y2.29": "Jamal Whitfield-Osei, Secretary of State", "a11y2.30": "Annelise Korhonen, State Treasurer", "a11y2.31": "Eleanor Quintanilla-Brooks, U.S. Senate", "a11y2.32": "Judge Raymond Ashworth-Lee, State Supreme Court, Seat 2", "a11y2.33": "Judge Ingrid Rutherford-Delgado, State Supreme Court, Seat 5", "a11y2.34": "Soren Pellegrino, State Auditor", "a11y2.35": "Hye-jin Montgomery, Superintendent of Public Instruction", "es2.36": "Start local. Win every county.", "es2.37": "24 counties"});Object.assign(d.es,{"meta.t..": "Partido Demócrata de Prairie State (concepto)", "meta.d..": "Encuentra el partido de tu condado, conoce la boleta estatal y usa las herramientas para votantes del Partido Demócrata de Prairie State. Concepto ficticio.", "meta.t.accessibility": "Accesibilidad | Partido Demócrata de Prairie State", "meta.d.accessibility": "Declaración de accesibilidad del sitio conceptual del Partido Demócrata de Prairie State.", "meta.t.counties": "Condados | Partido Demócrata de Prairie State", "meta.d.counties": "Explora el mapa de condados de Prairie State y encuentra a tu presidente de condado, la noche de reunión y la sede. Concepto ficticio.", "meta.t.donate": "Donar | Partido Demócrata de Prairie State", "meta.d.donate": "Proceso de donación de demostración con aportes únicos y mensuales. No se cobra ningún pago real.", "meta.t.events": "Eventos | Partido Demócrata de Prairie State", "meta.d.events": "Eventos estatales del Partido Demócrata de Prairie State con filtros, confirmación de asistencia y calendario. Eventos de ejemplo.", "meta.t.get-involved": "Participa | Partido Demócrata de Prairie State", "meta.d.get-involved": "Toma un turno de voluntariado, organiza una reunión o únete al grupo de universitarios y jóvenes demócratas. Inscripciones de demostración.", "meta.t.press-kit": "Kit de prensa | Partido Demócrata de Prairie State", "meta.d.press-kit": "Logotipos, colores, tipografía, biografías, ficha de datos y contacto de prensa del ficticio Partido Demócrata de Prairie State.", "meta.t.press": "Prensa | Partido Demócrata de Prairie State", "meta.d.press": "Comunicados y contacto de prensa del ficticio Partido Demócrata de Prairie State.", "meta.t.privacy": "Privacidad | Partido Demócrata de Prairie State", "meta.d.privacy": "Aviso de privacidad del sitio conceptual del Partido Demócrata de Prairie State.", "meta.t.ticket": "Boleta estatal | Partido Demócrata de Prairie State", "meta.d.ticket": "Conoce la boleta estatal ficticia del Partido Demócrata de Prairie State y filtra por cargo.", "meta.t.updates": "Noticias | Partido Demócrata de Prairie State", "meta.d.updates": "Noticias de los condados y redes del ficticio Partido Demócrata de Prairie State.", "meta.t.vote": "Votar | Partido Demócrata de Prairie State", "meta.d.vote": "Herramientas guiadas de demostración para registrarte, revisar tu registro, encontrar tu casilla y pedir tu boleta por correo. Fechas de ejemplo.", "a11y2.25": "Ilustración en mosaico de dos voluntarios con una tablilla y un volante que conversan con una vecina en la puerta de su casa.", "a11y2.26": "Marisol Hargrove, gobernadora", "a11y2.27": "Calvin Ibekwe-Marsh, vicegobernador", "a11y2.28": "Priscilla Vandenberg, fiscal general", "a11y2.29": "Jamal Whitfield-Osei, secretario de Estado", "a11y2.30": "Annelise Korhonen, tesorera estatal", "a11y2.31": "Eleanor Quintanilla-Brooks, Senado de EE. UU.", "a11y2.32": "Judge Raymond Ashworth-Lee, Corte Suprema estatal, escaño 2", "a11y2.33": "Judge Ingrid Rutherford-Delgado, Corte Suprema estatal, escaño 5", "a11y2.34": "Soren Pellegrino, auditor estatal", "a11y2.35": "Hye-jin Montgomery, superintendente de Instrucción Pública", "es2.36": "Empieza en lo local. Gana en cada condado.", "es2.37": "24 condados"});})();
